"""Copyright cachemiao. SPDX-License-Identifier: GPL-2.0-only"""
import json
import sys
import tempfile
import unittest
from pathlib import Path
from PIL import Image

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "scripts"))
from sync_logos import clean_stem, normalize_png, sync


class SyncTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.root = Path(self.temp.name)
        for name in ("tv", "radio", "data"):
            (self.root / name).mkdir()
        (self.root / "data/channels.json").write_text("[]\n", "utf-8")

    def test_clean_stem(self):
        self.assertEqual(clean_stem("01_CCTV-4K超高清"), "CCTV-4K")
        self.assertEqual(clean_stem("23_欢笑剧场4K_旧版台标"), "欢笑剧场4K_旧版台标")

    def test_normalize_crops_padding_and_fits_canvas(self):
        image = Image.new("RGBA", (667, 667), (0, 0, 0, 0))
        image.paste((220, 30, 30, 255), (0, 220, 667, 447))
        path = self.root / "pad.png"
        image.save(path)
        self.assertTrue(normalize_png(path))
        with Image.open(path) as result:
            self.assertEqual(result.size, (300, 180))
            self.assertEqual(result.mode, "RGBA")
            self.assertLess(result.getchannel("A").getextrema()[0], 255)
        self.assertFalse(normalize_png(path))

    def test_sync_registers_and_is_idempotent(self):
        Image.new("RGBA", (300, 180), (255, 0, 0, 128)).save(self.root / "tv/北京卫视4K.png")
        result = sync(self.root)
        self.assertEqual(len(result["added"]), 1)
        self.assertEqual(result["added"][0]["name"], "北京卫视4K")
        self.assertEqual(result["added"][0]["path"], "/tv/北京卫视4K.png")
        self.assertEqual(sync(self.root)["added"], [])

    def test_sync_inbox_strips_prefix_and_moves_to_tv(self):
        inbox = self.root / "4K频道台标"
        inbox.mkdir()
        Image.new("RGBA", (300, 180), (255, 0, 0, 128)).save(inbox / "01_CCTV-4K超高清.png")
        result = sync(self.root)
        self.assertTrue((self.root / "tv/CCTV-4K.png").is_file())
        self.assertEqual(result["added"][0]["name"], "CCTV-4K")
        self.assertEqual(list(inbox.iterdir()), [])


if __name__ == "__main__":
    unittest.main()
