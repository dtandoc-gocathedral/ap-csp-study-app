import json
import tempfile
import zipfile
from pathlib import Path
from xml.etree import ElementTree as ET

P_NS = "http://schemas.openxmlformats.org/presentationml/2006/main"
A_NS = "http://schemas.openxmlformats.org/drawingml/2006/main"
R_NS = "http://schemas.openxmlformats.org/officeDocument/2006/relationships"
REL_NS = "http://schemas.openxmlformats.org/package/2006/relationships"
SLIDE_REL_TYPE = "http://schemas.openxmlformats.org/officeDocument/2006/relationships/slide"

ET.register_namespace("a", A_NS)
ET.register_namespace("p", P_NS)
ET.register_namespace("r", R_NS)


def qn(namespace, tag):
    return f"{{{namespace}}}{tag}"


def add_fade_transition(slide_xml_path: Path) -> None:
    tree = ET.parse(slide_xml_path)
    root = tree.getroot()

    if root.find(qn(P_NS, "transition")) is not None:
        tree.write(slide_xml_path, encoding="utf-8", xml_declaration=True)
        return

    transition = ET.Element(qn(P_NS, "transition"), {"advClick": "1"})
    ET.SubElement(transition, qn(P_NS, "fade"))

    children = list(root)
    insert_at = 1 if children and children[0].tag == qn(P_NS, "cSld") else 0
    root.insert(insert_at, transition)
    tree.write(slide_xml_path, encoding="utf-8", xml_declaration=True)


def ensure_relationship(rels_path: Path, target_slide_number: int) -> str:
    if rels_path.exists():
        tree = ET.parse(rels_path)
        root = tree.getroot()
    else:
        root = ET.Element(qn(REL_NS, "Relationships"))
        tree = ET.ElementTree(root)

    target = f"../slides/slide{target_slide_number}.xml"
    for rel in root.findall(qn(REL_NS, "Relationship")):
        if rel.get("Type") == SLIDE_REL_TYPE and rel.get("Target") == target:
            return rel.get("Id")

    existing_ids = [
        int(rel.get("Id")[3:])
        for rel in root.findall(qn(REL_NS, "Relationship"))
        if rel.get("Id", "").startswith("rId") and rel.get("Id")[3:].isdigit()
    ]
    next_id = f"rId{max(existing_ids, default=0) + 1}"
    ET.SubElement(
        root,
        qn(REL_NS, "Relationship"),
        {"Id": next_id, "Type": SLIDE_REL_TYPE, "Target": target},
    )
    tree.write(rels_path, encoding="utf-8", xml_declaration=True)
    return next_id


def add_shape_link(slide_xml_path: Path, rels_path: Path, shape_name: str, target_slide_number: int) -> None:
    tree = ET.parse(slide_xml_path)
    root = tree.getroot()

    match = None
    for c_nv_pr in root.findall(f".//{qn(P_NS, 'cNvPr')}"):
        if c_nv_pr.get("name") == shape_name:
            match = c_nv_pr
            break

    if match is None:
        raise ValueError(f"Could not find shape named '{shape_name}' in {slide_xml_path.name}")

    r_id = ensure_relationship(rels_path, target_slide_number)
    existing = match.find(qn(A_NS, "hlinkClick"))
    if existing is not None:
        match.remove(existing)

    match.append(
        ET.Element(
            qn(A_NS, "hlinkClick"),
            {qn(R_NS, "id"): r_id, "action": "ppaction://hlinksldjump"},
        )
    )
    tree.write(slide_xml_path, encoding="utf-8", xml_declaration=True)


def rebuild_pptx(source_pptx: Path, temp_dir: Path) -> None:
    tmp_output = source_pptx.with_suffix(".tmp.pptx")
    with zipfile.ZipFile(tmp_output, "w", zipfile.ZIP_DEFLATED) as archive:
        for file_path in sorted(temp_dir.rglob("*")):
            if file_path.is_file():
                archive.write(file_path, file_path.relative_to(temp_dir))
    tmp_output.replace(source_pptx)


def main() -> None:
    manifest_path = Path("/Users/dtandoc/Documents/Codex/2026-05-07/files-mentioned-by-the-user-ap/relay-race-build/manual-20260507/deck-manifest.json")
    manifest = json.loads(manifest_path.read_text())
    pptx_path = Path(manifest["outputPptx"])

    with tempfile.TemporaryDirectory(prefix="relay-race-pptx-") as tmp:
        tmp_dir = Path(tmp)
        with zipfile.ZipFile(pptx_path) as archive:
            archive.extractall(tmp_dir)

        for slide_number in manifest["slideKeys"].values():
            slide_xml = tmp_dir / "ppt" / "slides" / f"slide{slide_number}.xml"
            add_fade_transition(slide_xml)

        for link in manifest["navLinks"]:
            slide_xml = tmp_dir / "ppt" / "slides" / f"slide{link['slideNumber']}.xml"
            rels_dir = tmp_dir / "ppt" / "slides" / "_rels"
            rels_dir.mkdir(parents=True, exist_ok=True)
            rels_path = rels_dir / f"slide{link['slideNumber']}.xml.rels"
            add_shape_link(slide_xml, rels_path, link["shapeName"], link["targetSlideNumber"])

        rebuild_pptx(pptx_path, tmp_dir)


if __name__ == "__main__":
    main()
