"""Modelele 3D de biologie: părți din BodyParts3D (OBJ) într-un singur .glb, câte un nod pe parte.
Sursa: BodyParts3D, © The Database Center for Life Science, CC BY 4.0
(https://dbarchive.biosciencedbc.jp/en/bodyparts3d/). Arhiva folosită: partof_BP3D_4.0_obj_99.zip.
Rulare: python3 tools/obj2glb.py <folderul dezarhivat>
Modelul e centrat și adus la raza 1; normalele le calculează Three.js la încărcare.
"""
import json
import struct
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
# nume de nod (folosit în JS) -> fișierul BodyParts3D
MODELS = {
    "ochi": {"sclerotica": "FJ1317", "coroida": "FJ1285", "coroida2": "FJ1286", "cornee": "FJ1289", "iris": "FJ1297",
             "cristalin": "FJ1305", "ligament": "FJ1320", "umoare-apoasa": "FJ1282", "corp-vitros": "FJ1331"},
    "nas": {"os-nazal-d": "FJ3378", "os-nazal-s": "FJ3272", "cartilaj-lateral-d": "FJ2558", "cartilaj-lateral-s": "FJ2556",
            "cartilaj-alar-d": "FJ2554", "cartilaj-alar-s": "FJ2555", "sept": "FJ2557", "vomer": "FJ3395",
            "cornet-d": "FJ3369", "cornet-s": "FJ3263", "etmoid": "FJ3199"},
    "limba": {"limba": "FJ2761"},
    # BodyParts3D nu are tiroida, epifiza și gonadele; hipofiza (FJ1796) e prea mică la scara trunchiului
    "glande": {"rinichi-d": "FJ3147", "rinichi-s": "FJ3145", "suprarenala-d": "FJ3130", "suprarenala-s": "FJ3129",
               "pancreas": ["FJ1895", "FJ1896", "FJ2629", "FJ2630"], "timus-d": "FJ3150", "timus-s": "FJ3151",
               "trahee": "FJ2541", "stomac": "FJ2564"},
}
# scheletul: fișierele grupate pe regiuni (tools/schelet.json) și simplificate prin unirea vârfurilor apropiate
SCHELET = json.loads((ROOT / "tools" / "schelet.json").read_text())
# creierul: lobii emisferelor din fișierele BodyParts3D (după numele „left/right ... lobe”), cerebelul, trunchiul cerebral,
# diencefalul, măduva și hipofiza; fără substanța albă internă și ventricule (tools/creier.json)
CREIER = json.loads((ROOT / "tools" / "creier.json").read_text())
CELL = {"schelet": .006, "creier": .016}


def read_obj(p):
    v, f = [], []
    for line in p.read_text().splitlines():
        if line.startswith("v "):
            v.append([float(x) for x in line.split()[1:4]])
        elif line.startswith("f "):
            idx = [int(x.split("/")[0]) - 1 for x in line.split()[1:]]
            f += [[idx[0], idx[k], idx[k + 1]] for k in range(1, len(idx) - 1)]
    return v, f


def merge(objs):
    v, f = [], []
    for ov, of in objs:
        f += [[i + len(v) for i in t] for t in of]
        v += ov
    return v, f


def cluster(v, f, cell):
    """Unește vârfurile din aceeași celulă a unei grile; triunghiurile turtite dispar."""
    key, nv, idx = {}, [], []
    for p in v:
        k = tuple(round(x / cell) for x in p)
        if k not in key:
            key[k] = len(nv)
            nv.append(p)
        idx.append(key[k])
    nf = {tuple(sorted(t)): t for t in ([idx[i] for i in t] for t in f) if len(set(t)) == 3}
    return nv, list(nf.values())


def build(name, parts, src):
    meshes = {k: merge([read_obj(src / f"{x}.obj") for x in ([fj] if isinstance(fj, str) else fj)]) for k, fj in parts.items()}
    allv = [p for v, _ in meshes.values() for p in v]
    c = [(min(p[i] for p in allv) + max(p[i] for p in allv)) / 2 for i in range(3)]
    r = max(sum((p[i] - c[i]) ** 2 for i in range(3)) ** .5 for p in allv)
    blob, views, accs, gmeshes, nodes = b"", [], [], [], []
    if name in CELL:
        meshes = {k: cluster(v, f, CELL[name] * r) for k, (v, f) in meshes.items()}
    for k, (v, f) in meshes.items():
        # BodyParts3D: z în sus; glTF: y în sus
        pts = [((p[0] - c[0]) / r, (p[2] - c[2]) / r, -(p[1] - c[1]) / r) for p in v]
        pos = b"".join(struct.pack("<3f", *p) for p in pts)
        fmt = "<H" if len(v) < 65536 else "<I"
        idx = b"".join(struct.pack(fmt, i) for t in f for i in t)
        for data, target in ((pos, 34962), (idx, 34963)):
            blob += b"\0" * (-len(blob) % 4)
            views.append({"buffer": 0, "byteOffset": len(blob), "byteLength": len(data), "target": target})
            blob += data
        accs.append({"bufferView": len(views) - 2, "componentType": 5126, "count": len(v), "type": "VEC3",
                     "min": [min(p[i] for p in pts) for i in range(3)], "max": [max(p[i] for p in pts) for i in range(3)]})
        accs.append({"bufferView": len(views) - 1, "componentType": 5123 if fmt == "<H" else 5125, "count": len(f) * 3, "type": "SCALAR"})
        gmeshes.append({"name": k, "primitives": [{"attributes": {"POSITION": len(accs) - 2}, "indices": len(accs) - 1}]})
        nodes.append({"name": k, "mesh": len(gmeshes) - 1})
    blob += b"\0" * (-len(blob) % 4)
    gltf = {"asset": {"version": "2.0", "copyright": "BodyParts3D, © The Database Center for Life Science, CC BY 4.0"},
            "scene": 0, "scenes": [{"nodes": list(range(len(nodes)))}], "nodes": nodes, "meshes": gmeshes,
            "accessors": accs, "bufferViews": views, "buffers": [{"byteLength": len(blob)}]}
    js = json.dumps(gltf, separators=(",", ":")).encode()
    js += b" " * (-len(js) % 4)
    out = ROOT / "assets" / "models" / f"{name}.glb"
    out.parent.mkdir(exist_ok=True)
    out.write_bytes(struct.pack("<III", 0x46546C67, 2, 28 + len(js) + len(blob)) +
                    struct.pack("<II", len(js), 0x4E4F534A) + js + struct.pack("<II", len(blob), 0x004E4942) + blob)
    print(out.name, out.stat().st_size // 1024, "KB")


if __name__ == "__main__":
    for name, parts in {**MODELS, "schelet": SCHELET, "creier": CREIER}.items():
        build(name, parts, Path(sys.argv[1]))
