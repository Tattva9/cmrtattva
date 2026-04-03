from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN
from pptx.enum.shapes import MSO_SHAPE

OUT_FILE = "OS_Project_Hierarchical_File_System.pptx"

prs = Presentation()
prs.slide_width = Inches(13.333)
prs.slide_height = Inches(7.5)

COLORS = {
    "bg": RGBColor(245, 248, 252),
    "panel": RGBColor(255, 255, 255),
    "primary": RGBColor(15, 45, 91),
    "accent": RGBColor(0, 133, 161),
    "muted": RGBColor(88, 103, 122),
    "title": RGBColor(10, 31, 68),
    "white": RGBColor(255, 255, 255),
    "line": RGBColor(206, 218, 232),
}


def style(run, size=20, bold=False, color="title", font="Segoe UI"):
    run.font.name = font
    run.font.size = Pt(size)
    run.font.bold = bold
    run.font.color.rgb = COLORS[color]


def set_background(slide):
    fill = slide.background.fill
    fill.solid()
    fill.fore_color.rgb = COLORS["bg"]


def add_header(slide, title, subtitle):
    bar = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0), Inches(0), prs.slide_width, Inches(0.9))
    bar.fill.solid(); bar.fill.fore_color.rgb = COLORS["primary"]; bar.line.fill.background()

    tb = slide.shapes.add_textbox(Inches(0.55), Inches(0.14), Inches(9.0), Inches(0.5))
    p = tb.text_frame.paragraphs[0]
    r = p.add_run(); r.text = title
    style(r, size=24, bold=True, color="white")

    sb = slide.shapes.add_textbox(Inches(9.4), Inches(0.2), Inches(3.4), Inches(0.4))
    sp = sb.text_frame.paragraphs[0]
    sp.alignment = PP_ALIGN.RIGHT
    sr = sp.add_run(); sr.text = subtitle
    style(sr, size=12, color="white")


def add_footer(slide, num):
    ln = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0), Inches(7.22), prs.slide_width, Inches(0.03))
    ln.fill.solid(); ln.fill.fore_color.rgb = COLORS["line"]; ln.line.fill.background()

    ft = slide.shapes.add_textbox(Inches(0.55), Inches(7.24), Inches(12.2), Inches(0.2))
    p = ft.text_frame.paragraphs[0]
    p.alignment = PP_ALIGN.RIGHT
    r = p.add_run(); r.text = f"Slide {num} | Operating Systems Project"
    style(r, size=10, color="muted")


def add_panel(slide):
    pn = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.6), Inches(1.15), Inches(12.1), Inches(5.8))
    pn.fill.solid(); pn.fill.fore_color.rgb = COLORS["panel"]
    pn.line.color.rgb = COLORS["line"]; pn.line.width = Pt(1.2)


def add_subtitle(slide, text):
    tb = slide.shapes.add_textbox(Inches(0.95), Inches(1.38), Inches(11.6), Inches(0.45))
    p = tb.text_frame.paragraphs[0]
    r = p.add_run(); r.text = text
    style(r, size=16, bold=True, color="accent")


def add_bullets(slide, bullets, x=1.2, y=2.02, w=11.1, h=4.9, size=20):
    tb = slide.shapes.add_textbox(Inches(x), Inches(y), Inches(w), Inches(h))
    tf = tb.text_frame
    tf.word_wrap = True
    tf.clear()
    for i, text in enumerate(bullets):
        p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
        p.bullet = True
        p.space_after = Pt(9)
        r = p.add_run(); r.text = text
        style(r, size=size)


def two_blocks(slide, left_title, left_points, right_title, right_points):
    cols = [(0.95, left_title, left_points), (6.85, right_title, right_points)]
    for x, title, points in cols:
        blk = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(x), Inches(2.1), Inches(5.45), Inches(4.6))
        blk.fill.solid(); blk.fill.fore_color.rgb = RGBColor(252, 254, 255)
        blk.line.color.rgb = RGBColor(195, 210, 230)

        tt = slide.shapes.add_textbox(Inches(x + 0.25), Inches(2.35), Inches(4.95), Inches(0.4))
        p = tt.text_frame.paragraphs[0]
        r = p.add_run(); r.text = title
        style(r, size=16, bold=True, color="primary")

        add_bullets(slide, points, x=x + 0.25, y=2.85, w=4.95, h=3.6, size=18)


def ops_table(slide):
    t = slide.shapes.add_table(5, 3, Inches(0.95), Inches(2.2), Inches(11.8), Inches(3.9)).table
    t.columns[0].width = Inches(2.4)
    t.columns[1].width = Inches(5.8)
    t.columns[2].width = Inches(3.6)

    hdr = ["OS Operation", "Kernel-Level Steps", "Complexity"]
    for j, h in enumerate(hdr):
        c = t.cell(0, j)
        c.text = h
        c.fill.solid(); c.fill.fore_color.rgb = COLORS["primary"]
        p = c.text_frame.paragraphs[0]
        p.alignment = PP_ALIGN.CENTER
        style(p.runs[0], size=13, bold=True, color="white")

    rows = [
        ("mkdir()", "Allocate inode + data block, add dirent, update parent link", "O(1) avg"),
        ("open()", "Path tokenize, dentry cache probe, inode permission check", "O(depth)"),
        ("rename()", "Lock source/target dirs, update dirents atomically", "O(log n)"),
        ("unlink()", "Remove dirent, decrement links, reclaim inode/blocks", "O(log n)"),
    ]
    for i, row in enumerate(rows, start=1):
        for j, text in enumerate(row):
            c = t.cell(i, j)
            c.text = text
            c.fill.solid(); c.fill.fore_color.rgb = RGBColor(250, 252, 255)
            p = c.text_frame.paragraphs[0]
            p.alignment = PP_ALIGN.LEFT if j != 2 else PP_ALIGN.CENTER
            style(p.runs[0], size=12)


def add_tree(slide):
    rt = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(5.85), Inches(2.0), Inches(1.7), Inches(0.55))
    rt.fill.solid(); rt.fill.fore_color.rgb = RGBColor(31, 73, 134); rt.line.fill.background()
    rt.text_frame.text = "/"
    rp = rt.text_frame.paragraphs[0]; rp.alignment = PP_ALIGN.CENTER
    style(rp.runs[0], size=15, bold=True, color="white")

    nodes = [("home",3.2,3.05),("var",5.8,3.05),("etc",8.4,3.05),("user",2.4,4.05),("docs",3.9,4.05),("log",5.4,4.05),("nginx",8.0,4.05)]
    for txt, x, y in nodes:
        n = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(x), Inches(y), Inches(1.45), Inches(0.5))
        n.fill.solid(); n.fill.fore_color.rgb = RGBColor(230, 240, 252)
        n.line.color.rgb = RGBColor(163, 188, 221)
        n.text_frame.text = txt
        np = n.text_frame.paragraphs[0]; np.alignment = PP_ALIGN.CENTER
        style(np.runs[0], size=13, bold=True, color="primary")

    pairs = [((6.7,2.55),(3.95,3.05)),((6.7,2.55),(6.55,3.05)),((6.7,2.55),(9.15,3.05)),((3.95,3.55),(3.1,4.05)),((3.95,3.55),(4.6,4.05)),((6.55,3.55),(6.1,4.05)),((9.15,3.55),(8.75,4.05))]
    for (x1,y1),(x2,y2) in pairs:
        c = slide.shapes.add_connector(1, Inches(x1), Inches(y1), Inches(x2), Inches(y2))
        c.line.color.rgb = RGBColor(120, 146, 182)
        c.line.width = Pt(1.5)


# 1 Title
s = prs.slides.add_slide(prs.slide_layouts[6])
set_background(s)
h = s.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0), Inches(0), prs.slide_width, prs.slide_height)
h.fill.solid(); h.fill.fore_color.rgb = RGBColor(13, 36, 77); h.line.fill.background()
a = s.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0), Inches(5.7), prs.slide_width, Inches(1.8))
a.fill.solid(); a.fill.fore_color.rgb = RGBColor(0, 133, 161); a.fill.transparency = 0.08; a.line.fill.background()
box = s.shapes.add_textbox(Inches(0.9), Inches(1.15), Inches(11.8), Inches(4.3)).text_frame
box.clear()
p = box.paragraphs[0]; r = p.add_run(); r.text = "Operating Systems Project\nDesign and Implementation of\nHierarchical File System Directory Structure"
style(r, size=37, bold=True, color="white")
p2 = box.add_paragraph(); p2.space_before = Pt(16); r2 = p2.add_run(); r2.text = "Advanced presentation for students and faculty"
style(r2, size=20, color="white")
p3 = box.add_paragraph(); p3.space_before = Pt(32); r3 = p3.add_run(); r3.text = "Course: Operating Systems"
style(r3, size=16, color="white")

# 2 agenda
s = prs.slides.add_slide(prs.slide_layouts[6]); set_background(s); add_header(s, "Project Agenda", "Slide 2 of 10"); add_panel(s)
add_subtitle(s, "Roadmap of the OS project presentation")
add_bullets(s, ["Problem definition and OS motivation", "Hierarchical directory model and design goals", "Kernel data structures: inode, dentry, superblock", "Implementation architecture and system calls flow", "Evaluation metrics, challenges, and conclusion"])
add_footer(s,2)

# 3 problem
s = prs.slides.add_slide(prs.slide_layouts[6]); set_background(s); add_header(s, "Problem Statement", "Slide 3 of 10"); add_panel(s)
add_subtitle(s, "Why an OS needs hierarchical directory structures")
two_blocks(s, "System Need", ["Flat namespace fails at scale with large file counts", "Multi-user OS requires isolation and controlled sharing", "Applications need predictable path semantics"], "Project Objective", ["Design a tree-based namespace rooted at /", "Implement efficient lookup and update operations", "Ensure consistency under concurrent kernel access"])
add_footer(s,3)

# 4 design goals
s = prs.slides.add_slide(prs.slide_layouts[6]); set_background(s); add_header(s, "Design Goals", "Slide 4 of 10"); add_panel(s)
add_subtitle(s, "Functional and non-functional requirements")
add_bullets(s, ["Correctness: no orphaned entries and valid parent-child relationships", "Performance: low-latency path resolution for deep directory trees", "Security: UNIX-style rwx permissions and ownership checks", "Reliability: crash-safe metadata updates through journaling", "Extensibility: support quotas, snapshots, and distributed metadata"])
add_footer(s,4)

# 5 structures
s = prs.slides.add_slide(prs.slide_layouts[6]); set_background(s); add_header(s, "Kernel Data Structures", "Slide 5 of 10"); add_panel(s)
add_subtitle(s, "Internal representation used in the OS implementation")
two_blocks(s, "Metadata Objects", ["Inode table stores file type, owner, mode bits, pointers", "Dentry maps filename to inode number", "Superblock tracks free space and global state"], "Directory Indexing", ["Small dirs use compact linear lists", "Large dirs use hashed or B-tree based indexing", "Dentry cache accelerates repeated path lookup"])
add_footer(s,5)

# 6 algorithms
s = prs.slides.add_slide(prs.slide_layouts[6]); set_background(s); add_header(s, "System Call Operations", "Slide 6 of 10"); add_panel(s)
add_subtitle(s, "Implementation mapping from API to kernel actions")
ops_table(s)
add_footer(s,6)

# 7 traversal
s = prs.slides.add_slide(prs.slide_layouts[6]); set_background(s); add_header(s, "Path Traversal", "Slide 7 of 10"); add_panel(s)
add_subtitle(s, "Example resolution in kernel: /home/user/docs/report.txt")
add_tree(s)
nt = s.shapes.add_textbox(Inches(0.95), Inches(5.05), Inches(11.8), Inches(1.35)).text_frame
nt.clear()
p = nt.paragraphs[0]
r = p.add_run(); r.text = "Traversal algorithm: split path into tokens -> walk inode tree level by level -> validate execute permissions -> fetch final inode and return file descriptor."
style(r, size=15, color="muted")
add_footer(s,7)

# 8 architecture
s = prs.slides.add_slide(prs.slide_layouts[6]); set_background(s); add_header(s, "Implementation Architecture", "Slide 8 of 10"); add_panel(s)
add_subtitle(s, "Layered architecture used in this operating systems project")
two_blocks(s, "Core Layers", ["VFS interface for generic file APIs", "Directory manager for create/remove/rename/traverse", "Block allocator for inode and data placement"], "Consistency Layers", ["Write-ahead journal for metadata transactions", "Fine-grained locks on inode and directory objects", "Recovery routine for replay after crash"])
add_footer(s,8)

# 9 evaluation
s = prs.slides.add_slide(prs.slide_layouts[6]); set_background(s); add_header(s, "Evaluation and Challenges", "Slide 9 of 10"); add_panel(s)
add_subtitle(s, "Measured outcomes and optimization strategy")
add_bullets(s, ["Metric: average lookup latency under varying directory depth", "Metric: metadata throughput for mkdir/rename/unlink workload", "Challenge: lock contention in hot directories", "Optimization: reader-writer locks plus dentry cache tuning", "Challenge: crash consistency with heavy updates", "Optimization: batched journal commits with checkpoints"])
add_footer(s,9)

# 10 conclusion
s = prs.slides.add_slide(prs.slide_layouts[6]); set_background(s); add_header(s, "Conclusion", "Slide 10 of 10"); add_panel(s)
add_subtitle(s, "Operating systems project summary")
add_bullets(s, ["Hierarchical directory design provides scalability, security, and usability", "Implementation integrates inode metadata, indexing, locking, and journaling", "Prototype demonstrates practical kernel-level directory operations", "Future scope: distributed namespace, snapshot-aware traversal, and benchmarking automation"], h=3.8)
qa = s.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(3.8), Inches(5.9), Inches(5.7), Inches(0.85))
qa.fill.solid(); qa.fill.fore_color.rgb = COLORS["accent"]; qa.line.fill.background()
qa.text_frame.text = "Questions and Answers"
qp = qa.text_frame.paragraphs[0]; qp.alignment = PP_ALIGN.CENTER
style(qp.runs[0], size=22, bold=True, color="white")
add_footer(s,10)

prs.save(OUT_FILE)
print(OUT_FILE)
