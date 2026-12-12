"""Test the lightweight runner without compiling Rust or allocating large buffers."""

import contextlib
import fcntl
import io
import json
import os
from pathlib import Path
import sys
import tempfile
import unittest
from unittest.mock import patch

import accept_threshold_light as light


class LightAcceptanceTests(unittest.TestCase):
    def setUp(self):
        stack = contextlib.ExitStack()
        self.addCleanup(stack.close)
        directory = Path(stack.enter_context(tempfile.TemporaryDirectory()))
        stack.enter_context(patch.object(light, "OUTPUT", directory))
        self.report = directory / "report.json"

    def test_process_sampling_includes_only_our_group(self):
        with patch("subprocess.check_output", return_value=" 42 900\n 7 999999\n42 200\n"):
            self.assertEqual(light.group_kib(42), 1100)

    def test_watchdog_stops_idle_child_on_budget_or_missing_accounting(self):
        # The child only sleeps. Simulate a high reading or broken monitor.
        for rss, timeout, error in [(2049, 5, "RSS exceeded"), (0, 5, "accounting"), (1, 0, "0s")]:
            with self.subTest(error=error), patch.object(light, "group_kib", return_value=rss):
                row = dict(name="idle")
                with self.assertRaisesRegex(RuntimeError, error):
                    light.run_phase(row, [sys.executable, "-B", "-c", "import time; time.sleep(10)"],
                                    timeout=timeout, limit=2)
                self.assertLess(row["elapsed_seconds"], 5)

    def test_no_operator_environment(self):
        with patch.dict(os.environ, QTN_SIGNER_PASSPHRASE="ignored", RAYON_NUM_THREADS="32"):
            env = light.restricted_env()
        self.assertNotIn("QTN_SIGNER_PASSPHRASE", env)
        self.assertEqual(env["RAYON_NUM_THREADS"], "1")

    def test_lock_preserves_active_report(self):
        self.report.write_text("active")
        with (light.OUTPUT / "run.lock").open("a") as lock:
            fcntl.flock(lock, fcntl.LOCK_EX)
            with self.assertRaisesRegex(RuntimeError, "already running"):
                light.accept()
        self.assertEqual(self.report.read_text(), "active")

    def test_failed_preflight_replaces_stale_success(self):
        self.report.write_text('{"status":"passed"}')
        with patch.object(light, "group_kib", return_value=0), patch("shutil.which", return_value="ok"):
            with self.assertRaisesRegex(RuntimeError, "cannot monitor"):
                light.accept()
        self.assertEqual(json.loads(self.report.read_text())["status"], "failed")

    def test_missing_or_wrong_case_cannot_pass(self):
        for output in ["", "not finished", "done\nQTN-LIGHT-PASS sign"]:
            with patch.object(light, "run_phase", return_value=output):
                with self.assertRaisesRegex(RuntimeError, "completion marker"):
                    light.run_case(dict(name="pair"), "example")

    def test_changed_source_cannot_pass(self):
        def fake_run(row, *_):
            row.update(elapsed_seconds=1, peak_sampled_mib=1)
            return "dummy"

        with contextlib.ExitStack() as stack:
            stack.enter_context(contextlib.redirect_stdout(io.StringIO()))
            stack.enter_context(patch("shutil.which", return_value="ok"))
            stack.enter_context(patch.object(light, "group_kib", return_value=1))
            stack.enter_context(patch.object(light, "source_digest", side_effect=["a", "b"]))
            stack.enter_context(patch.object(light, "build_example", side_effect=fake_run))
            stack.enter_context(patch.object(light, "run_case", side_effect=fake_run))
            with self.assertRaisesRegex(RuntimeError, "inputs changed"):
                light.accept()
        report = json.loads(self.report.read_text())
        self.assertFalse(report["full_acceptance"])
        self.assertEqual(report["status"], "failed")
        self.assertEqual([row["name"] for row in report["phases"]], ["build", *light.CASES])


if __name__ == "__main__":
    unittest.main()
