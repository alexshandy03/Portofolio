import React from "react";
import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Link,
} from "@react-pdf/renderer";
import type { Lang } from "@/context/LanguageContext";
import { CONTACT_LINKS, PORTFOLIO_DATA } from "@/data/portfolio";
import { PROJECTS } from "@/data/projects";

const colors = {
  bg: "#f6fbf8",
  white: "#ffffff",
  emerald900: "#064e3b",
  emerald800: "#065f46",
  emerald700: "#047857",
  emerald100: "#d1fae5",
  emerald50: "#ecfdf5",
  slate900: "#0f172a",
  slate700: "#334155",
  slate600: "#475569",
  border: "#064e3b26",
  codeBg: "#041d15",
  codeText: "#d1fae5",
};

function clean(text: string) {
  return text
    .replace(/→/g, "->")
    .replace(/←/g, "<-")
    .replace(/—/g, "-")
    .replace(/–/g, "-")
    .replace(/“|”/g, '"')
    .replace(/‘|’/g, "'")
    .replace(/·/g, "-");
}

const styles = StyleSheet.create({
  page: {
    backgroundColor: colors.bg,
    color: colors.slate900,
    fontFamily: "Helvetica",
    fontSize: 10,
    paddingTop: 34,
    paddingBottom: 62,
    paddingHorizontal: 38,
  },
  footer: {
    position: "absolute",
    left: 38,
    right: 38,
    bottom: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: 7,
  },
  footerText: {
    fontSize: 8,
    color: colors.emerald800,
  },
  coverBanner: {
    backgroundColor: colors.emerald900,
    borderRadius: 10,
    paddingVertical: 18,
    paddingHorizontal: 18,
    marginBottom: 14,
  },
  coverEyebrow: {
    fontSize: 8,
    letterSpacing: 1.4,
    textTransform: "uppercase",
    color: "#a7f3d0",
    marginBottom: 7,
    fontFamily: "Helvetica-Bold",
  },
  coverName: {
    fontSize: 21,
    color: colors.white,
    fontFamily: "Helvetica-Bold",
    marginBottom: 5,
    lineHeight: 1.25,
  },
  coverRole: {
    fontSize: 10,
    color: "#d1fae5",
    lineHeight: 1.45,
    marginBottom: 10,
  },
  chip: {
    backgroundColor: "#ffffff1f",
    borderRadius: 6,
    paddingVertical: 4,
    paddingHorizontal: 8,
    marginBottom: 4,
    alignSelf: "flex-start",
  },
  chipText: {
    fontSize: 8,
    color: colors.white,
    lineHeight: 1.3,
  },
  headingBlock: {
    marginBottom: 8,
  },
  sectionEyebrow: {
    fontSize: 8,
    letterSpacing: 1.3,
    textTransform: "uppercase",
    color: colors.emerald700,
    fontFamily: "Helvetica-Bold",
    marginBottom: 3,
  },
  sectionTitle: {
    fontSize: 13.5,
    color: colors.slate900,
    fontFamily: "Helvetica-Bold",
    marginBottom: 5,
    lineHeight: 1.3,
  },
  sectionSubtitle: {
    fontSize: 9,
    color: colors.slate600,
    lineHeight: 1.45,
    marginBottom: 0,
  },
  body: {
    fontSize: 9.5,
    color: colors.slate700,
    lineHeight: 1.48,
    marginBottom: 7,
  },
  bodyTight: {
    fontSize: 9.5,
    color: colors.slate700,
    lineHeight: 1.45,
    marginBottom: 0,
  },
  card: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    paddingVertical: 9,
    paddingHorizontal: 10,
    marginBottom: 7,
  },
  cardTitle: {
    fontSize: 10.5,
    fontFamily: "Helvetica-Bold",
    color: colors.slate900,
    marginBottom: 3,
    lineHeight: 1.35,
  },
  cardMeta: {
    fontSize: 8,
    color: colors.emerald800,
    marginBottom: 3,
    lineHeight: 1.35,
  },
  label: {
    fontSize: 7.5,
    letterSpacing: 1,
    textTransform: "uppercase",
    color: colors.emerald700,
    fontFamily: "Helvetica-Bold",
    marginTop: 7,
    marginBottom: 3,
  },
  bulletRow: {
    flexDirection: "row",
    marginBottom: 3,
    paddingRight: 2,
  },
  bulletMark: {
    width: 10,
    fontSize: 9,
    color: colors.emerald700,
  },
  bulletText: {
    flex: 1,
    fontSize: 9,
    color: colors.slate700,
    lineHeight: 1.4,
  },
  tocCard: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 11,
    marginTop: 12,
  },
  tocTitle: {
    fontSize: 10,
    fontFamily: "Helvetica-Bold",
    color: colors.emerald900,
    marginBottom: 6,
  },
  tocItem: {
    fontSize: 9,
    color: colors.slate700,
    marginBottom: 3,
    lineHeight: 1.35,
  },
  kpiRow: {
    flexDirection: "row",
    marginTop: 10,
  },
  kpiCard: {
    flex: 1,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 7,
    padding: 8,
    marginRight: 6,
  },
  kpiCardLast: {
    flex: 1,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 7,
    padding: 8,
  },
  kpiValue: {
    fontSize: 10,
    fontFamily: "Helvetica-Bold",
    color: colors.emerald800,
    marginBottom: 2,
  },
  kpiLabel: {
    fontSize: 8,
    fontFamily: "Helvetica-Bold",
    color: colors.slate900,
    marginBottom: 2,
  },
  kpiSub: {
    fontSize: 7,
    color: colors.slate600,
    lineHeight: 1.3,
  },
  toolChipRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 5,
  },
  toolChip: {
    backgroundColor: colors.emerald100,
    borderRadius: 4,
    paddingVertical: 3,
    paddingHorizontal: 6,
    marginRight: 4,
    marginBottom: 4,
  },
  toolChipText: {
    fontSize: 7.5,
    color: colors.emerald900,
    fontFamily: "Helvetica-Bold",
  },
  link: {
    fontSize: 9,
    color: colors.emerald800,
    textDecoration: "none",
    marginBottom: 5,
    lineHeight: 1.4,
  },
  profileCard: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    paddingVertical: 9,
    paddingHorizontal: 10,
    width: "48.5%",
  },
  profileRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 2,
    marginBottom: 8,
  },
  scoreTrack: {
    height: 6,
    backgroundColor: colors.emerald50,
    borderRadius: 99,
    marginTop: 5,
    marginBottom: 4,
    overflow: "hidden",
  },
  scoreFill: {
    height: 6,
    backgroundColor: colors.emerald700,
    borderRadius: 99,
  },
  scoreMeta: {
    fontSize: 8,
    color: colors.emerald800,
    marginBottom: 2,
  },
  codeCard: {
    backgroundColor: colors.codeBg,
    borderRadius: 8,
    paddingVertical: 9,
    paddingHorizontal: 10,
    marginBottom: 7,
  },
  codeFilename: {
    fontSize: 8,
    color: "#6ee7b7",
    fontFamily: "Helvetica-Bold",
    marginBottom: 4,
  },
  codeCaption: {
    fontSize: 8,
    color: "#a7f3d0",
    marginBottom: 6,
    lineHeight: 1.35,
  },
  codeText: {
    fontSize: 7.5,
    color: colors.codeText,
    lineHeight: 1.4,
    fontFamily: "Courier",
  },
  metaRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 6,
  },
  metaPill: {
    backgroundColor: colors.emerald100,
    borderRadius: 5,
    paddingVertical: 3,
    paddingHorizontal: 7,
    marginRight: 5,
    marginBottom: 4,
  },
  metaPillText: {
    fontSize: 7.5,
    color: colors.emerald900,
    fontFamily: "Helvetica-Bold",
  },
});

const PDF_COPY = {
  id: {
    docTitle: "Portfolio Data Science",
    about: "Tentang",
    problem: "Masalah",
    approach: "Pendekatan",
    outcomes: "Hasil",
    highlights: "Sorotan",
    tools: "Tools",
    page: "Halaman",
    contact: "Kontak",
    admin: "Administrasi & Operasional",
    soft: "Keterampilan Personal",
    skills: "Kompetensi Pendukung",
    tocTitle: "Isi dokumen",
    tocItems: [
      "1. Tentang & ringkasan profil",
      "2. Cara bekerja (MBTI, RIASEC, pillars)",
      "3. Big Five snapshot kerja",
      "4. Toolkit data science",
      "5. Kompetensi pendukung",
      "6. Sample code Python / SQL / BI",
      "7. Proyek analytics (4 studi kasus)",
      "8. Pengalaman, akademik, lab & kontak",
    ],
    bigFive: "Big Five",
    artifacts: "Artefak / unduhan",
    demo: "Demo interaktif",
    samples: "Contoh workspace analytics",
    scoreOf: "dari 100",
  },
  en: {
    docTitle: "Data Science Portfolio",
    about: "About",
    problem: "Problem",
    approach: "Approach",
    outcomes: "Outcomes",
    highlights: "Highlights",
    tools: "Tools",
    page: "Page",
    contact: "Contact",
    admin: "Administration & Operations",
    soft: "Personal Skills",
    skills: "Supporting Competencies",
    tocTitle: "Document contents",
    tocItems: [
      "1. About & profile snapshot",
      "2. How I work (MBTI, RIASEC, pillars)",
      "3. Big Five work snapshot",
      "4. Data science toolkit",
      "5. Supporting competencies",
      "6. Python / SQL / BI code samples",
      "7. Analytics projects (4 case studies)",
      "8. Experience, academics, lab & contact",
    ],
    bigFive: "Big Five",
    artifacts: "Artifacts / downloads",
    demo: "Interactive demo",
    samples: "Analytics workspace samples",
    scoreOf: "out of 100",
  },
} as const;

function PageFooter({
  name,
  pageLabel,
}: {
  name: string;
  pageLabel: string;
}) {
  return (
    <View style={styles.footer} fixed>
      <Text style={styles.footerText}>{name}</Text>
      <Text
        style={styles.footerText}
        render={({ pageNumber, totalPages }) =>
          `${pageLabel} ${pageNumber} / ${totalPages}`
        }
      />
    </View>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <View>
      {items.map((item) => (
        <View key={item} style={styles.bulletRow} wrap={false}>
          <Text style={styles.bulletMark}>•</Text>
          <Text style={styles.bulletText}>{clean(item)}</Text>
        </View>
      ))}
    </View>
  );
}

function SectionHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <View style={styles.headingBlock} minPresenceAhead={72} wrap={false}>
      <Text style={styles.sectionEyebrow}>{clean(eyebrow)}</Text>
      <Text style={styles.sectionTitle}>{clean(title)}</Text>
      {subtitle ? (
        <Text style={styles.sectionSubtitle}>{clean(subtitle)}</Text>
      ) : null}
    </View>
  );
}

function Card({ children }: { children: React.ReactNode }) {
  return (
    <View style={styles.card} wrap={false} minPresenceAhead={48}>
      {children}
    </View>
  );
}

function ScoreBar({ score }: { score: number }) {
  const width = `${Math.max(8, Math.min(100, score))}%`;
  return (
    <View style={styles.scoreTrack}>
      <View style={[styles.scoreFill, { width }]} />
    </View>
  );
}

export function PortfolioPdfDocument({ lang }: { lang: Lang }) {
  const data = PORTFOLIO_DATA[lang];
  const projects = PROJECTS[lang];
  const copy = PDF_COPY[lang];
  const courseChunks = [
    data.academic.courses.slice(0, 4),
    data.academic.courses.slice(4),
  ];
  const codeTabs = data.toolkit.tabs.filter((tab) => Boolean(tab.code));

  return (
    <Document
      title={`Portfolio - ${data.hero.name}`}
      author={data.hero.name}
      subject={copy.docTitle}
      language={lang}
    >
      {/* Cover + About + TOC */}
      <Page size="A4" style={styles.page}>
        <View style={styles.coverBanner} wrap={false}>
          <Text style={styles.coverEyebrow}>{copy.docTitle}</Text>
          <Text style={styles.coverName}>{data.hero.name}</Text>
          <Text style={styles.coverRole}>{clean(data.hero.roleHeadline)}</Text>
          <View>
            <View style={styles.chip}>
              <Text style={styles.chipText}>{clean(data.hero.statusBadge)}</Text>
            </View>
            <View style={styles.chip}>
              <Text style={styles.chipText}>
                {clean(data.hero.scheduleBadge)}
              </Text>
            </View>
            <View style={styles.chip}>
              <Text style={styles.chipText}>{clean(data.hero.location)}</Text>
            </View>
          </View>
        </View>

        <SectionHeader eyebrow={copy.about} title={data.hero.aboutTitle} />
        {data.hero.aboutBody.map((paragraph, index) => (
          <Text key={`about-${index}`} style={styles.body}>
            {clean(paragraph)}
          </Text>
        ))}

        <View style={styles.kpiRow} wrap={false}>
          {data.hero.kpis.map((kpi, index) => (
            <View
              key={kpi.label}
              style={
                index === data.hero.kpis.length - 1
                  ? styles.kpiCardLast
                  : styles.kpiCard
              }
            >
              <Text style={styles.kpiValue}>{clean(kpi.value)}</Text>
              <Text style={styles.kpiLabel}>{clean(kpi.label)}</Text>
              <Text style={styles.kpiSub}>{clean(kpi.sub)}</Text>
            </View>
          ))}
        </View>

        <View style={styles.tocCard} wrap={false}>
          <Text style={styles.tocTitle}>{copy.tocTitle}</Text>
          {copy.tocItems.map((item) => (
            <Text key={item} style={styles.tocItem}>
              {item}
            </Text>
          ))}
        </View>

        <PageFooter name={data.hero.name} pageLabel={copy.page} />
      </Page>

      {/* How I Work - narrative + profiles + pillars */}
      <Page size="A4" style={styles.page}>
        <SectionHeader
          eyebrow={data.howIWork.eyebrow}
          title={data.howIWork.title}
          subtitle={data.howIWork.subtitle}
        />
        {data.howIWork.paragraphs.map((paragraph, index) => (
          <Text key={`hiw-${index}`} style={styles.body}>
            {clean(paragraph)}
          </Text>
        ))}

        <View style={styles.profileRow} wrap={false}>
          {data.howIWork.profiles.map((profile) => (
            <View key={profile.framework} style={styles.profileCard}>
              <Text style={styles.cardMeta}>{clean(profile.framework)}</Text>
              <Text style={styles.cardTitle}>{clean(profile.value)}</Text>
              <Text style={styles.bodyTight}>{clean(profile.detail)}</Text>
            </View>
          ))}
        </View>

        {data.howIWork.pillars.map((pillar) => (
          <Card key={pillar.id}>
            <Text style={styles.cardTitle}>{clean(pillar.title)}</Text>
            <Text style={styles.bodyTight}>{clean(pillar.description)}</Text>
          </Card>
        ))}

        <PageFooter name={data.hero.name} pageLabel={copy.page} />
      </Page>

      {/* Big Five page */}
      <Page size="A4" style={styles.page}>
        <SectionHeader
          eyebrow={data.howIWork.eyebrow}
          title={data.howIWork.bigFiveTitle}
          subtitle={copy.bigFive}
        />
        {data.howIWork.bigFive.map((trait) => (
          <Card key={trait.id}>
            <Text style={styles.cardTitle}>{clean(trait.label)}</Text>
            <Text style={styles.scoreMeta}>
              {clean(`${trait.level} - ${trait.score} ${copy.scoreOf}`)}
            </Text>
            <ScoreBar score={trait.score} />
            <Text style={styles.bodyTight}>{clean(trait.note)}</Text>
          </Card>
        ))}
        <PageFooter name={data.hero.name} pageLabel={copy.page} />
      </Page>

      {/* Toolkit tools */}
      <Page size="A4" style={styles.page}>
        <SectionHeader
          eyebrow={data.toolkit.eyebrow}
          title={data.toolkit.title}
          subtitle={data.toolkit.subtitle}
        />
        {data.toolkit.tools.map((tool) => (
          <Card key={tool.id}>
            <Text style={styles.cardTitle}>{clean(tool.name)}</Text>
            <Text style={styles.cardMeta}>
              {clean(`${tool.category} - ${tool.status}`)}
            </Text>
            <Text style={styles.bodyTight}>{clean(tool.description)}</Text>
          </Card>
        ))}
        <PageFooter name={data.hero.name} pageLabel={copy.page} />
      </Page>

      {/* Supporting skills */}
      <Page size="A4" style={styles.page}>
        <SectionHeader
          eyebrow={data.toolkit.eyebrow}
          title={copy.skills}
          subtitle={data.toolkit.softAndAdminTitle}
        />
        <Card>
          <Text style={styles.cardTitle}>{copy.admin}</Text>
          <View style={{ marginTop: 4 }}>
            <Bullets items={data.toolkit.adminSkills} />
          </View>
        </Card>
        <Card>
          <Text style={styles.cardTitle}>{copy.soft}</Text>
          <View style={{ marginTop: 4 }}>
            <Bullets items={data.toolkit.personalSkills} />
          </View>
        </Card>
        <Card>
          <Text style={styles.cardTitle}>{clean(data.toolkit.codeSectionTitle)}</Text>
          <Text style={styles.bodyTight}>
            {clean(data.toolkit.codeSectionSubtitle)}
          </Text>
        </Card>
        <PageFooter name={data.hero.name} pageLabel={copy.page} />
      </Page>

      {/* Workspace code samples */}
      <Page size="A4" style={styles.page}>
        <SectionHeader
          eyebrow={data.toolkit.eyebrow}
          title={copy.samples}
          subtitle={data.toolkit.codeSectionSubtitle}
        />
        {codeTabs.map((tab) => (
          <View key={tab.id} style={styles.codeCard} wrap={false}>
            <Text style={styles.codeFilename}>
              {clean(`${tab.label} - ${tab.filename}`)}
            </Text>
            <Text style={styles.codeCaption}>{clean(tab.caption)}</Text>
            <Text style={styles.codeText}>{clean(tab.code ?? "")}</Text>
          </View>
        ))}
        {data.toolkit.tabs
          .filter((tab) => !tab.code)
          .map((tab) => (
            <Card key={tab.id}>
              <Text style={styles.cardTitle}>{clean(tab.label)}</Text>
              <Text style={styles.cardMeta}>{clean(tab.filename)}</Text>
              <Text style={styles.bodyTight}>{clean(tab.caption)}</Text>
            </Card>
          ))}
        <PageFooter name={data.hero.name} pageLabel={copy.page} />
      </Page>

      {/* Projects */}
      {projects.map((project, index) => (
        <Page key={project.slug} size="A4" style={styles.page}>
          <SectionHeader
            eyebrow={data.projectsSection.eyebrow}
            title={
              index === 0
                ? data.projectsSection.title
                : `${data.projectsSection.title} (${index + 1}/${projects.length})`
            }
            subtitle={
              index === 0 ? data.projectsSection.subtitle : undefined
            }
          />

          <Card>
            <Text style={styles.cardMeta}>{clean(project.courseLabel)}</Text>
            <Text style={styles.cardTitle}>{clean(project.title)}</Text>
            <Text style={styles.body}>{clean(project.summary)}</Text>

            <Text style={styles.label}>{copy.problem}</Text>
            <Text style={styles.body}>{clean(project.problem)}</Text>

            <Text style={styles.label}>{copy.approach}</Text>
            <Text style={styles.body}>{clean(project.approach)}</Text>

            <Text style={styles.label}>{copy.outcomes}</Text>
            <Bullets items={project.outcomes} />

            <Text style={styles.label}>{copy.highlights}</Text>
            <Bullets items={project.highlights} />

            <Text style={styles.label}>{copy.tools}</Text>
            <View style={styles.toolChipRow}>
              {project.tools.map((tool) => (
                <View key={tool} style={styles.toolChip}>
                  <Text style={styles.toolChipText}>{clean(tool)}</Text>
                </View>
              ))}
            </View>

            {project.demoLabel ? (
              <>
                <Text style={styles.label}>{copy.demo}</Text>
                <Text style={styles.bodyTight}>{clean(project.demoLabel)}</Text>
              </>
            ) : null}

            {project.downloads.length > 0 ? (
              <>
                <Text style={styles.label}>{copy.artifacts}</Text>
                <Bullets items={project.downloads.map((file) => file.label)} />
              </>
            ) : null}
          </Card>

          <PageFooter name={data.hero.name} pageLabel={copy.page} />
        </Page>
      ))}

      {/* Experience first chunk */}
      <Page size="A4" style={styles.page}>
        <SectionHeader
          eyebrow={data.experience.eyebrow}
          title={data.experience.title}
          subtitle={data.experience.subtitle}
        />
        <Card>
          <Text style={styles.cardTitle}>
            {clean(data.experience.balanceBannerTitle)}
          </Text>
          <Text style={styles.bodyTight}>
            {clean(data.experience.balanceBannerBody)}
          </Text>
        </Card>

        {data.experience.items.slice(0, 2).map((item) => (
          <Card key={item.id}>
            <Text style={styles.cardMeta}>
              {clean(
                `${
                  item.type === "work"
                    ? data.experience.workLabel
                    : data.experience.orgLabel
                } - ${item.period}`
              )}
            </Text>
            <Text style={styles.cardTitle}>{clean(item.role)}</Text>
            <Text style={styles.body}>
              {clean(`${item.organization} - ${item.location}`)}
            </Text>
            <Text style={styles.body}>{clean(item.summary)}</Text>
            <Bullets items={item.highlights} />
            <View style={styles.toolChipRow}>
              {item.tags.map((tag) => (
                <View key={tag} style={styles.toolChip}>
                  <Text style={styles.toolChipText}>{clean(tag)}</Text>
                </View>
              ))}
            </View>
          </Card>
        ))}

        <PageFooter name={data.hero.name} pageLabel={copy.page} />
      </Page>

      {/* Remaining experience */}
      {data.experience.items.slice(2).length > 0 ? (
        <Page size="A4" style={styles.page}>
          <SectionHeader
            eyebrow={data.experience.eyebrow}
            title={data.experience.title}
          />
          {data.experience.items.slice(2).map((item) => (
            <Card key={item.id}>
              <Text style={styles.cardMeta}>
                {clean(
                  `${
                    item.type === "work"
                      ? data.experience.workLabel
                      : data.experience.orgLabel
                  } - ${item.period}`
                )}
              </Text>
              <Text style={styles.cardTitle}>{clean(item.role)}</Text>
              <Text style={styles.body}>
                {clean(`${item.organization} - ${item.location}`)}
              </Text>
              <Text style={styles.body}>{clean(item.summary)}</Text>
              <Bullets items={item.highlights} />
              <View style={styles.toolChipRow}>
                {item.tags.map((tag) => (
                  <View key={tag} style={styles.toolChip}>
                    <Text style={styles.toolChipText}>{clean(tag)}</Text>
                  </View>
                ))}
              </View>
            </Card>
          ))}
          <PageFooter name={data.hero.name} pageLabel={copy.page} />
        </Page>
      ) : null}

      {/* Academic courses */}
      {courseChunks.map((chunk, chunkIndex) =>
        chunk.length > 0 ? (
          <Page key={`courses-${chunkIndex}`} size="A4" style={styles.page}>
            <SectionHeader
              eyebrow={data.academic.eyebrow}
              title={
                chunkIndex === 0
                  ? data.academic.title
                  : data.academic.courseworkHeading
              }
              subtitle={
                chunkIndex === 0 ? data.academic.subtitle : undefined
              }
            />
            {chunkIndex === 0 ? (
              <Text style={[styles.cardTitle, { marginBottom: 7 }]}>
                {clean(data.academic.courseworkHeading)}
              </Text>
            ) : null}
            {chunk.map((course) => (
              <Card key={course.id}>
                <Text style={styles.cardMeta}>{clean(course.trackLabel)}</Text>
                <Text style={styles.cardTitle}>{clean(course.title)}</Text>
                <Text style={styles.bodyTight}>{clean(course.description)}</Text>
              </Card>
            ))}
            <PageFooter name={data.hero.name} pageLabel={copy.page} />
          </Page>
        ) : null
      )}

      {/* Lab concepts */}
      <Page size="A4" style={styles.page}>
        <SectionHeader
          eyebrow={data.academic.eyebrow}
          title={data.academic.labHeading}
          subtitle={data.academic.labSubtitle}
        />
        {data.academic.labConcepts.map((lab) => (
          <Card key={lab.id}>
            <Text style={styles.cardMeta}>{clean(lab.badge)}</Text>
            <Text style={styles.cardTitle}>{clean(lab.title)}</Text>
            <Text style={styles.body}>{clean(lab.context)}</Text>
            <Text style={styles.body}>{clean(lab.outcome)}</Text>
            <Text style={styles.cardMeta}>
              {clean(`${lab.metricLabel}: ${lab.metricValue}`)}
            </Text>
            <View style={styles.toolChipRow}>
              {lab.tools.map((tool) => (
                <View key={tool} style={styles.toolChip}>
                  <Text style={styles.toolChipText}>{clean(tool)}</Text>
                </View>
              ))}
            </View>
          </Card>
        ))}
        <PageFooter name={data.hero.name} pageLabel={copy.page} />
      </Page>

      {/* Education + Contact */}
      <Page size="A4" style={styles.page}>
        <SectionHeader
          eyebrow={data.education.eyebrow}
          title={data.education.title}
        />
        {data.education.items.map((edu) => (
          <Card key={edu.institution}>
            <Text style={styles.cardMeta}>{clean(edu.period)}</Text>
            <Text style={styles.cardTitle}>{clean(edu.institution)}</Text>
            <Text style={styles.body}>{clean(edu.program)}</Text>
            <Text style={styles.bodyTight}>{clean(edu.details)}</Text>
          </Card>
        ))}

        <SectionHeader eyebrow={data.cta.eyebrow} title={copy.contact} />
        <View style={styles.metaRow} wrap={false}>
          <View style={styles.metaPill}>
            <Text style={styles.metaPillText}>
              {clean(data.hero.location)}
            </Text>
          </View>
          <View style={styles.metaPill}>
            <Text style={styles.metaPillText}>
              {clean(data.hero.scheduleBadge)}
            </Text>
          </View>
          <View style={styles.metaPill}>
            <Text style={styles.metaPillText}>
              {clean(data.hero.statusBadge)}
            </Text>
          </View>
        </View>
        <Text style={styles.body}>{clean(data.cta.description)}</Text>
        <Text style={styles.body}>{clean(data.cta.availabilityNote)}</Text>
        <Card>
          <Link src={CONTACT_LINKS.mailto} style={styles.link}>
            {`${data.cta.buttons.emailLabel}: ${CONTACT_LINKS.email}`}
          </Link>
          <Link src={CONTACT_LINKS.linkedin} style={styles.link}>
            {`${data.cta.buttons.linkedinLabel}: linkedin.com/in/alexandra-brigita-shandy`}
          </Link>
          <Link src={CONTACT_LINKS.instagram} style={styles.link}>
            {`${data.cta.buttons.instagramLabel}: @rigitashan`}
          </Link>
          <Link src={CONTACT_LINKS.github} style={styles.link}>
            {`${data.cta.buttons.githubLabel}: github.com/alexshandy03/Portofolio`}
          </Link>
        </Card>

        <PageFooter name={data.hero.name} pageLabel={copy.page} />
      </Page>
    </Document>
  );
}
