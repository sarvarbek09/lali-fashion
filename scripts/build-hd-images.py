"""Convert chosen licensed originals into public/img/hd/<code>-{800,1440}.webp.

Usage: python scripts/build-hd-images.py [SRC_DIR]
SRC_DIR defaults to E:/lali-assets/instagram/photos (files named YEAR_CODE.jpg).
Prints `code w h` for the 1440 file; lib/media.ts holds those numbers.
The list here must match lib/media.ts (tests/unit/media.test.ts checks every file exists).
"""
import os
import sys
from PIL import Image, ImageOps

SRC = sys.argv[1] if len(sys.argv) > 1 else 'E:/lali-assets/instagram/photos'
OUT = os.path.join(os.path.dirname(__file__), '..', 'public', 'img', 'hd')
WIDTHS = (800, 1440)
QUALITY = 78

# file stem -> fraction of height to keep (crops a caption burned into the bottom edge); 1 = whole frame
PICKS = {
    # Melancholia
    '2026_De0sLe8iJpU': 1, '2026_DfBnxGWCL7D': 1, '2026_DfFDO2FCIA0': 1, '2026_DfJcaBECCQw': 1, '2026_DfUACJGiJQp': 1, '2026_DfbmM9jCOeJ': 1,
    # Two Heroines (SS26)
    '2026_DYmV7OqCFyM': 1, '2026_DYt62oVCARy': 1, '2026_DZ7ciZaCD_A': 1, '2026_DZO6IzxCFNd': 1, '2026_DZeIduIiP_j': 1, '2026_DZy_CL0iFVO': 1,
    '2026_DasXo4-CEq2': 1, '2026_Dba2EJkCOM0': 1, '2026_Dbk2J18CLoB': 1, '2026_Dc3FxRgCMGv': 1, '2026_DcBpdvoiGzj': 1, '2026_DcpvI3piGNU': 1,
    '2026_DdF7VOeCGlu': 1, '2026_DdYatJEiBnx': 1, '2026_DdqAFT8CHhA': 1, '2026_DeJ5rHqiKiz': 1,
    # Menswear
    '2026_DY3g0S5iAk_': 1, '2026_DZ_6kQeiEPB': 1, '2026_DaVFsIGiAWY': 1, '2026_DbHz1stiLYP': 1, '2026_DcLUFIQiJwk': 1,
    # Tashkent Sets the Rhythm
    '2026_DXYuYIWCIzU': 1, '2026_DXogy24CAGx': 1, '2026_DYBc6AGiOH7': 1, '2026_DYJQZwQCCr1': 1, '2026_DYRlAPQCJWy': 1, '2026_DVTZRrMiA-P': 1,
    # The Gold of Bukhara
    '2025_DMzz3VXoF7H': 1, '2025_DNGNOFYoeLa': 1, '2025_DNha17LIRVT': 1, '2025_DP6aYptCN4R': 1, '2025_DPdJ2ckCFv4': 1, '2025_DPeDHkmiMEx': 1,
    '2025_DQ3MrKziIDz': 1, '2025_DQ_rROfiM43': 1, '2025_DR31Y11iB1X': 1, '2025_DRJMVAoiJbc': 1, '2025_DR__gKLCHnN': 1, '2025_DRq5llViDfH': 1,
    '2025_DSkRqdbCG5x': 1, '2025_DSpLPiOCEWf': 1, '2026_DT1yes4CAvv': 1, '2026_DTIN1YGCEW4': 1, '2026_DTSAsjoCIfY': 1, '2026_DTaTkWUCCw7': 1,
    '2026_DTjlwYFCMi1': 1, '2026_DTrYPY-iHTr': 1, '2026_DUF-osgCKBe': 1, '2026_DUU8MIeCG-h': 1,
    # Ballet & Poetry
    '2024_DDCMBlfITxk': 1, '2024_DDdznZTIpUp': 1, '2024_DDjcIZDIBI5': 1, '2024_DDyPnoSI7kT': 1, '2025_DEZ3Z6qobfp': 1, '2025_DF7pWoxo5Y0': 1,
    '2025_DFef7wNJdro': 1, '2025_DGYBi2EIcP_': 1, '2025_DGYDCKaooFG': 1, '2025_DGdZ6p6o9Yh': 1, '2025_DGf0-mAIxVC': 1, '2025_DIER1nnIkpT': 1,
    '2025_DITvdW5oSFY': 1, '2025_DIqgQf2onYL': 1, '2025_DJZW0wjoOhL': 1, '2025_DJbz2dXIpIg': 1, '2025_DKCqStVIb5Z': 1, '2025_DLJnvS4I-qy': 1,
    '2025_DQMZDt_iPQH': 1, '2024_DDt4yTQo4hk': 1,
    # Ornament and sources
    '2025_DLsxTogIRa8': 0.94, '2026_DWLLlVtCNpK': 1, '2026_DVshNDUiHrp': 0.91, '2026_DVS2LruCDEU': 1, '2023_C0OTurqotiY': 1,
}


def main():
    os.makedirs(OUT, exist_ok=True)
    for stem, keep in PICKS.items():
        code = stem.split('_', 1)[1]
        im = ImageOps.exif_transpose(Image.open(os.path.join(SRC, stem + '.jpg'))).convert('RGB')
        if keep < 1:
            im = im.crop((0, 0, im.width, round(im.height * keep)))
        for w in WIDTHS:
            h = round(im.height * w / im.width)
            out = im if im.width == w else im.resize((w, h), Image.LANCZOS)
            out.save(os.path.join(OUT, f'{code}-{w}.webp'), 'WEBP', quality=QUALITY, method=6)
        print(code, 1440, round(im.height * 1440 / im.width))
    assert len(PICKS) == len(set(s.split('_', 1)[1] for s in PICKS)), 'duplicate code'


if __name__ == '__main__':
    main()
