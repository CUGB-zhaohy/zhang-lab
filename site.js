const translations = {
  en: {
    skip: "Skip to content", navigation: "Main navigation", language: "Language", chineseLanguage: "Chinese",
    welcome: "Welcome to the", ourResearch: "Our research",
    overview: "Home", news: "News", team: "Team", projects: "Research",
    statsTitle: "Lab at a glance", statsTeam: "Team members", statsPapers: "Publications listed",
    statsProjects: "Research projects", exampleProjects: "Example projects",
    statsCitations: "Recorded citations",
    lastUpdated: "Last updated", backToTop: "Back to top",
    joinUs: "Join Us",
    joinUsEmail: "Email the lab",
    life: "Lab Life",
    moreNews: (count) => "Show more news (" + count + ")", lessNews: "Show less news",
    olderNews: "Older news", datePending: "Date to be confirmed",
    archivePrevious: "Previous page", archiveNext: "Next page",
    archivePagination: "News pages", archivePage: (page, total) => "Page " + page + " of " + total,
    close: "Close",
    openPhoto: "View full photo",
    newsPhotos: "News photos", showNewsPhoto: (number) => "Show photo " + number,
    newsPhotoCount: (number, total) => "Photo " + number + " of " + total,
    alumni: "Lab Alumni",
    alumniName: "Name", alumniStage: "Stage in the lab", alumniYears: "Years in the lab", alumniAffiliation: "Current affiliation",
    alumniSupervisors: "Supervisors", alumniStageSeparator: ", ",
    alumniStages: { phd: "PhD", masters: "Master’s", undergraduates: "Undergraduate", postdoc: "Postdoctoral researcher" },
    publications: "Publications", contact: "Contact",
    resources: "Resources", resourcesIntro: "Software, datasets and knowledge bases for deep-time geoscience.",
    resourceWebsite: "Visit database", resourceRepository: "View on GitHub",
    resourcePrivateRepository: "GitHub repository access is required.",
    meetTeam: "Meet the team",
    leader: "Principal investigator", collaborators: "Collaborating researchers", phd: "PhD students",
    masters: "Master’s students", undergraduates: "Undergraduate students",
    cohort: (year) => "Enrolled in " + year,
    profileLinks: { university: "University profile", googleScholar: "Google Scholar" },
    opensInNewTab: " (opens in a new tab)",
    projectTitle: "Research direction", projectPending: "Project summaries and research directions will be added here.",
    projectImage: "Project image placeholder", publicationImage: "Article image placeholder", openFullImage: "View full-size image",
    featured: "Featured publications", previous: "Previous", next: "Next", allPublications: "All publications",
    featuredImageNote: "Illustrative image", office: "Office", contactNote: "For research collaboration and general enquiries.", example: "example",
    labAuthorLegend: "Bold", authorLegend: " indicates a lab member. * indicates a corresponding author.",
    corresponding: "Corresponding author", email: "Email", address: "Address",
    emailPending: "Lab email to be added", addressPending: "Office address to be added",
    position: (current, total) => current + " of " + total
  },
  zh: {
    skip: "跳到正文", navigation: "主导航", language: "语言", chineseLanguage: "中文",
    welcome: "欢迎来到", ourResearch: "研究方向",
    overview: "首页", news: "团队动态", team: "团队成员", projects: "研究方向",
    statsTitle: "科研成果概览", statsTeam: "在组成员", statsPapers: "已收录论文",
    statsProjects: "研究项目", exampleProjects: "研究项目（示例）",
    statsCitations: "已核实被引次数",
    lastUpdated: "内容更新于", backToTop: "返回顶部",
    joinUs: "招生与合作",
    joinUsEmail: "邮件联系",
    life: "组内掠影",
    moreNews: (count) => "展开更多动态（" + count + " 条）", lessNews: "收起旧动态",
    olderNews: "往期动态", datePending: "日期待补充",
    archivePrevious: "上一页", archiveNext: "下一页",
    archivePagination: "动态分页", archivePage: (page, total) => "第 " + page + " 页，共 " + total + " 页",
    close: "关闭",
    openPhoto: "查看大图",
    newsPhotos: "新闻照片", showNewsPhoto: (number) => "查看第 " + number + " 张照片",
    newsPhotoCount: (number, total) => "第 " + number + " 张，共 " + total + " 张",
    alumni: "毕业成员",
    alumniName: "姓名", alumniStage: "在组阶段", alumniYears: "在组时间", alumniAffiliation: "现单位",
    alumniSupervisors: "导师", alumniStageSeparator: "、",
    alumniStages: { phd: "博士", masters: "硕士", undergraduates: "本科", postdoc: "博士后" },
    publications: "发表文章", contact: "联系我们",
    resources: "科研资源", resourcesIntro: "面向深时地球科学研究的软件、数据集和知识库。",
    resourceWebsite: "访问数据库", resourceRepository: "查看 GitHub 仓库",
    resourcePrivateRepository: "访问需要 GitHub 仓库权限。",
    meetTeam: "认识团队成员",
    leader: "课题组负责人", collaborators: "合作研究人员", phd: "博士生", masters: "硕士生",
    undergraduates: "本科生",
    profileLinks: { university: "学校主页", googleScholar: "Google 学术" },
    opensInNewTab: "（在新标签页打开）",
    cohort: (year) => year + " 级",
    projectTitle: "研究方向", projectPending: "研究方向与项目介绍待补充。",
    projectImage: "项目配图占位", publicationImage: "论文配图占位", openFullImage: "查看大图",
    featured: "代表性论文", previous: "上一篇", next: "下一篇", allPublications: "全部发表文章",
    featuredImageNote: "配图为示意图", office: "办公室", contactNote: "欢迎联系我们交流科研合作及其他事项。", example: "示例",
    labAuthorLegend: "加粗", authorLegend: "表示组内成员，* 表示通讯作者。",
    corresponding: "通讯作者", email: "邮箱", address: "地址",
    emailPending: "课题组邮箱待补充", addressPending: "办公地址待补充",
    position: (current, total) => "第 " + current + " 篇，共 " + total + " 篇"
  }
};

let language = "en";
const get = (id) => document.getElementById(id);
const detail = get("detail-dialog");
const closeDetail = detail.querySelector(".detail-close");
const newsArchive = get("news-archive");
const newsToggle = get("news-toggle");
const archiveTitle = get("archive-title");
const archivePrevious = get("archive-prev");
const archiveNext = get("archive-next");
const newsPageSize = 10;
let archivePage = 0;

function localized(value) {
  if (typeof value === "string") return value;
  return value?.[language] || value?.en || "";
}

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function imageSlot(source, className, placeholder, description = "") {
  if (!source) return element("span", className + " placeholder", placeholder);
  const image = element("img", className);
  image.src = source;
  image.alt = description;
  image.loading = "lazy";
  return image;
}

function linkedFigureImage(source, className, placeholder, description, linkTitle) {
  const visual = imageSlot(source, className, placeholder, description);
  if (!source) return visual;
  const link = element("a", "figure-image-link");
  link.href = source;
  link.target = "_blank";
  link.rel = "noopener";
  link.title = linkTitle;
  link.append(visual);
  return link;
}

function renderTeam(copy) {
  const groups = labContent.team.filter(({ members }) => members.length).map(({ role, members }) => {
    const students = ["phd", "masters", "undergraduates"].includes(role);
    const group = element("section", "team-group team-" + role + (students ? " student-group" : ""));
    group.append(element("h3", "", copy[role]));
    const schools = students ? new Set(members.map((member) => localized(member.affiliation)).filter(Boolean)) : new Set();
    const sharedSchool = schools.size === 1;
    if (sharedSchool) group.append(element("p", "muted team-school", schools.values().next().value));
    const profiles = element("ul", "profiles");
    for (const member of members) {
      const profile = element("li", "profile");
      const name = localized(member.name);
      const biography = element("div", "biography");
      biography.append(element("h4", "", name));
      if (students && member.cohortYear) biography.append(element("p", "person-cohort", copy.cohort(member.cohortYear)));
      if (!sharedSchool && member.affiliation) {
        biography.append(element("p", "person-affiliation", localized(member.affiliation)));
      }
      if (member.description) {
        biography.append(element("p", "muted", localized(member.description)));
      }
      const links = Object.entries(member.links ?? {});
      if (links.length) {
        const actions = element("div", "profile-links");
        for (const [kind, url] of links) {
          const link = element("a", "profile-link", copy.profileLinks[kind]);
          link.href = url;
          link.target = "_blank";
          link.rel = "noopener";
          link.append(element("span", "sr-only", copy.opensInNewTab));
          actions.append(link);
        }
        biography.append(actions);
      }
      if (member.photo) {
        const portrait = element("div", "portrait-frame");
        portrait.append(imageSlot(member.photo, "portrait", "", name));
        profile.append(portrait);
      }
      profile.append(biography);
      profiles.append(profile);
    }
    group.append(profiles);
    return group;
  });
  get("team-groups").replaceChildren(...groups);
}

function renderAlumni(copy) {
  get("alumni").hidden = labContent.alumni.length === 0;
  get("alumni-list").replaceChildren(...labContent.alumni.map((member) => {
    const row = element("tr");
    const displayName = localized(member.name);
    const name = element("th", "");
    name.scope = "row";
    if (member.profileUrl) {
      const link = element("a", "alumni-profile-link", displayName);
      link.href = member.profileUrl;
      const arrow = element("span", "alumni-profile-arrow", "↗");
      arrow.setAttribute("aria-hidden", "true");
      link.append(arrow);
      name.append(link);
    } else {
      name.textContent = displayName;
    }
    row.append(name);
    const stages = [member.stage].flat().map((stage) => copy.alumniStages[stage]);
    for (const [label, value] of [
      [copy.alumniStage, stages.join(copy.alumniStageSeparator)],
      [copy.alumniYears, member.years],
      [copy.alumniSupervisors, localized(member.supervisors)],
      [copy.alumniAffiliation, localized(member.affiliation)]
    ]) {
      const cell = element("td", "");
      const mobileLabel = element("span", "alumni-label", label);
      mobileLabel.setAttribute("aria-hidden", "true");
      cell.append(mobileLabel, element("span", "", value));
      row.append(cell);
    }
    return row;
  }));
}

function renderProjects(copy) {
  const projects = labContent.projects.length
    ? labContent.projects
    : [{ title: copy.projectTitle, description: copy.projectPending }];
  get("project-list").replaceChildren(...projects.map((project) => {
    const card = element("article", "project");
    const summary = element("div", "project-summary");
    summary.append(element("h3", "", localized(project.title)),
      element("p", "muted", localized(project.description)));
    const figure = element("figure", "project-figure");
    const caption = localized(project.caption);
    figure.append(linkedFigureImage(project.image, "project-visual", copy.projectImage,
      caption || localized(project.title), copy.openFullImage));
    if (caption) figure.append(element("figcaption", "", caption));
    card.append(figure, summary);
    return card;
  }));
}

function authorLine(authors, copy) {
  const line = element("p", "authors");
  for (const [index, author] of authors.entries()) {
    if (index) line.append(", ");
    const name = element(author.labMember ? "strong" : "span", "", localized(author.name));
    if (author.corresponding) {
      const mark = element("abbr", "author-mark", "*");
      mark.title = copy.corresponding;
      const description = element("span", "sr-only", " (" + copy.corresponding + ")");
      mark.setAttribute("aria-hidden", "true");
      name.append(mark, description);
    }
    line.append(name);
  }
  return line;
}

function paperDetails(paper, copy, headingTag, highlight = false) {
  const details = element("div", "paper-details");
  const heading = element(headingTag, "", localized(paper.title));
  if (paper.doiUrl) {
    const link = element("a", "", localized(paper.title));
    link.href = paper.doiUrl;
    heading.replaceChildren(link);
  }
  const volumeAndIssue = paper.issue ? (paper.volume || "") + "(" + paper.issue + ")" : paper.volume;
  const citationDetails = [volumeAndIssue, paper.pages || paper.articleNumber].filter(Boolean).join(", ");
  const citationText = [paper.year, citationDetails].filter(Boolean).join(" · ");
  const citation = element("p", "journal");
  citation.append(element("cite", "", localized(paper.journal)),
    " · " + citationText + (language === "en" && paper.inChinese ? " (In Chinese)" : ""));
  if (highlight) details.append(citation);
  details.append(heading);
  if (highlight && paper.summary) details.append(element("p", "muted paper-summary", localized(paper.summary)));
  details.append(authorLine(paper.authors, copy));
  if (!highlight) details.append(citation);
  return details;
}

function createCarousel(id, renderSlide) {
  const root = get(id);
  const isLife = id === "life-carousel";
  const stage = element("div", "carousel-stage");
  const slide = element("div", "carousel-main");
  const previous = element("button", "carousel-side carousel-previous");
  const next = element("button", "carousel-side carousel-next");
  const position = element("p", "carousel-position");
  position.setAttribute("role", "status");
  previous.type = next.type = "button";
  if (isLife) {
    const controls = element("div", "life-controls");
    controls.append(previous, position, next);
    stage.append(slide, controls);
    root.append(stage);
  } else {
    stage.append(previous, slide, next);
    root.append(stage, position);
  }
  let entries = [];
  let selected = 0;
  let start;
  let suppressClickUntil = 0;
  let animations = [];

  function show(from = selected, direction = 0) {
    const copy = translations[language];
    root.hidden = entries.length === 0;
    if (!entries.length) return;
    const previews = entries.length > 1;
    stage.classList.toggle("has-previews", previews);
    animations.forEach((animation) => animation.cancel());
    animations = [];
    for (const [index, frame] of Array.from(slide.children).entries()) {
      const active = index === selected;
      frame.classList.toggle("is-current", active);
      frame.classList.remove("is-leaving");
      frame.inert = !active;
    }
    if (direction && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const outgoing = slide.children[from];
      const incoming = slide.children[selected];
      const options = { duration: 340, easing: "cubic-bezier(.25, .7, .25, 1)" };
      outgoing.classList.add("is-leaving");
      animations = [
        outgoing.animate([{ transform: "translateX(0)" }, { transform: "translateX(" + (-100 * direction) + "%)" }], options),
        incoming.animate([{ transform: "translateX(" + (100 * direction) + "%)" }, { transform: "translateX(0)" }], options)
      ];
      animations[0].onfinish = () => outgoing.classList.remove("is-leaving");
    }
    for (const [button, offset, label] of [
      [previous, -1, copy.previous],
      [next, 1, copy.next]
    ]) {
      button.hidden = !previews;
      if (!previews) continue;
      const neighbor = entries[(selected + offset + entries.length) % entries.length];
      button.setAttribute("aria-label", label + " · " + localized(neighbor.title));
    }
    position.textContent = previews ? (isLife ? copy.newsPhotoCount : copy.position)(selected + 1, entries.length) : "";
    position.hidden = !previews;
  }

  function move(offset) {
    if (entries.length < 2) return;
    const from = selected;
    selected = (selected + offset + entries.length) % entries.length;
    show(from, offset);
  }

  previous.addEventListener("click", () => move(-1));
  next.addEventListener("click", () => move(1));
  root.addEventListener("keydown", (event) => {
    if (!["ArrowLeft", "ArrowRight"].includes(event.key) || entries.length < 2) return;
    event.preventDefault();
    if (slide.contains(document.activeElement)) {
      (event.key === "ArrowLeft" ? previous : next).focus();
    }
    move(event.key === "ArrowLeft" ? -1 : 1);
  });
  stage.addEventListener("pointerdown", (event) => {
    start = event.pointerType === "touch" && event.isPrimary ? event : undefined;
    suppressClickUntil = 0;
  });
  stage.addEventListener("pointercancel", () => { start = undefined; });
  stage.addEventListener("pointerup", (event) => {
    if (!start || event.pointerId !== start.pointerId) return;
    const dx = event.clientX - start.clientX;
    const dy = event.clientY - start.clientY;
    start = undefined;
    if (entries.length < 2 || Math.abs(dx) < 40 || Math.abs(dx) <= Math.abs(dy)) return;
    suppressClickUntil = performance.now() + 400;
    move(dx < 0 ? 1 : -1);
  });
  stage.addEventListener("click", (event) => {
    if (performance.now() >= suppressClickUntil) return;
    event.preventDefault();
    event.stopPropagation();
  }, true);
  return (items) => {
    entries = items;
    selected = Math.max(0, Math.min(selected, entries.length - 1));
    slide.replaceChildren(...items.map((item) => {
      const frame = element("div", "carousel-frame");
      frame.append(renderSlide(item, translations[language]));
      return frame;
    }));
    show();
  };
}

function eventMetadata(item) {
  const metadata = element("span", "event-meta");
  if (item.date) {
    const date = element("time", "", new Intl.DateTimeFormat(language === "zh" ? "zh-CN" : "en", {
      dateStyle: "medium", timeZone: "UTC"
    }).format(new Date(item.date)));
    date.dateTime = item.date;
    metadata.append(date);
  } else {
    metadata.append(translations[language].datePending);
  }
  metadata.append(" · " + localized(item.location));
  if (item.example) metadata.append(" · " + translations[language].example);
  return metadata;
}

function openDetail(item) {
  const copy = translations[language];
  const title = localized(item.title);
  const heading = element("h2", "", title);
  heading.id = "detail-title";
  const photo = item.gallery?.length
    ? newsGallery(item, copy, title)
    : imageSlot(item.image, "detail-image", copy.featuredImageNote, title);
  const body = element("div", "detail-body");
  body.append(heading, eventMetadata(item));
  if (item.example) body.append(element("p", "section-note", copy.featuredImageNote));
  const description = localized(item.body || item.description);
  for (const paragraph of description.split(/\n+/).filter(Boolean)) body.append(element("p", "", paragraph));
  get("detail-content").replaceChildren(photo, body);
  detail.showModal();
  detail.scrollTop = 0;
  closeDetail.focus();
}

function newsGallery(item, copy, title) {
  const sources = [item.image, ...item.gallery];
  const gallery = element("div", "news-photo-viewer");
  const stage = element("div", "news-gallery-stage");
  const strip = element("div", "news-gallery");
  strip.setAttribute("role", "group");
  strip.setAttribute("aria-label", copy.newsPhotos);
  const status = element("p", "news-photo-count");
  status.setAttribute("role", "status");
  const photos = sources.map((source) => imageSlot(source, "detail-image news-gallery-image", "", title));
  const buttons = sources.map((source, index) => {
    const button = element("button", "news-gallery-thumb");
    button.type = "button";
    button.setAttribute("aria-label", copy.showNewsPhoto(index + 1));
    button.append(imageSlot(source, "news-gallery-preview", ""));
    button.addEventListener("click", () => selectPhoto(index));
    button.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      const step = event.key === "ArrowRight" ? 1 : -1;
      const next = (index + step + sources.length) % sources.length;
      selectPhoto(next);
      buttons[next].focus();
    });
    return button;
  });

  function selectPhoto(index) {
    photos.forEach((photo, i) => photo.setAttribute("aria-hidden", String(i !== index)));
    buttons.forEach((button, i) => button.setAttribute("aria-pressed", String(i === index)));
    status.textContent = copy.newsPhotoCount(index + 1, sources.length);
  }

  selectPhoto(0);
  stage.append(...photos);
  strip.append(...buttons);
  gallery.append(stage, strip, status);
  return gallery;
}

const sortedNews = labContent.news.filter((item) => !item.example)
  .sort((a, b) => (b.date || "9999").localeCompare(a.date || "9999"));
const latestNews = sortedNews.slice(0, 3);
const olderNews = sortedNews.slice(3);

function newsCard(item, copy) {
  const article = element("article", "news-item");
  const button = element("button", "news-button");
  button.type = "button";
  button.setAttribute("aria-haspopup", "dialog");
  button.addEventListener("click", () => openDetail(item));
  const dateColumn = element("span", "news-date");
  if (item.date) {
    const [year, month, day] = item.date.split("-");
    const date = element("time", "");
    date.dateTime = item.date;
    date.append(element("strong", "", month + "." + day), element("span", "", year));
    dateColumn.append(date);
  } else {
    dateColumn.textContent = copy.datePending;
  }
  const summary = element("span", "news-summary");
  summary.append(element("span", "news-headline", localized(item.title)),
    element("span", "news-description", localized(item.description)));
  button.append(dateColumn, summary, imageSlot(item.image, "news-image", copy.featuredImageNote));
  article.append(button);
  return article;
}

function renderNews(copy) {
  get("news-list").replaceChildren(...latestNews.map((item) => newsCard(item, copy)));
  get("news-actions").hidden = !olderNews.length;
  newsArchive.hidden = !olderNews.length;
  newsToggle.textContent = newsArchive.inert ? copy.moreNews(olderNews.length) : copy.lessNews;
  if (!newsArchive.inert) showNewsPage(archivePage);
}

function showNewsPage(page) {
  const copy = translations[language];
  const pageCount = Math.max(1, Math.ceil(olderNews.length / newsPageSize));
  archivePage = Math.max(0, Math.min(page, pageCount - 1));
  const start = archivePage * newsPageSize;
  const entries = olderNews.slice(start, start + newsPageSize);
  get("archive-list").replaceChildren(...entries.map((item) => newsCard(item, copy)));
  archivePrevious.disabled = archivePage === 0;
  archiveNext.disabled = archivePage === pageCount - 1;
  get("archive-status").textContent = copy.archivePage(archivePage + 1, pageCount);
  get("archive-pagination").hidden = pageCount <= 1;
}

const renderLife = createCarousel("life-carousel", (item, copy) => {
  const button = element("button", "life-photo");
  button.type = "button";
  if (item.image) {
    const source = new URL(item.image, document.baseURI);
    button.style.setProperty("--life-backdrop", 'url("' + source.href + '")');
  }
  button.setAttribute("aria-haspopup", "dialog");
  button.addEventListener("click", () => openDetail(item));
  const caption = element("span", "life-caption");
  caption.append(element("strong", "", localized(item.title)), eventMetadata(item), element("span", "life-full-photo", copy.openPhoto));
  button.append(imageSlot(item.image, "life-image", copy.featuredImageNote), caption);
  return button;
});

const renderFeatured = createCarousel("featured-carousel", (paper, copy) => {
  const slide = element("article", "paper-slide");
  const figure = element("figure", "paper-figure");
  const caption = localized(paper.imageCaption);
  figure.append(linkedFigureImage(paper.image, "paper-visual", copy.publicationImage,
    caption || localized(paper.title), copy.openFullImage));
  if (paper.image && caption) figure.append(element("figcaption", "", caption));
  slide.append(figure, paperDetails(paper, copy, "h4", true));
  return slide;
});

function renderPublications(copy) {
  const papers = [...labContent.publications].sort((a, b) => b.year - a.year);
  const featured = papers.filter((paper) => paper.featured).sort((a, b) =>
    (a.featuredOrder ?? Number.MAX_SAFE_INTEGER) - (b.featuredOrder ?? Number.MAX_SAFE_INTEGER));
  get("featured-carousel").closest(".featured").hidden = !featured.length;
  renderFeatured(featured);

  const groups = new Map();
  for (const paper of papers) {
    if (!groups.has(paper.year)) groups.set(paper.year, []);
    groups.get(paper.year).push(paper);
  }
  get("publication-years").replaceChildren(...Array.from(groups, ([year, papersInYear]) => {
    const group = element("section", "year-group");
    const list = element("ol", "paper-list");
    for (const paper of papersInYear) {
      const entry = element("li");
      entry.append(paperDetails(paper, copy, "h5"));
      list.append(entry);
    }
    group.append(element("h4", "year", String(year)), list);
    return group;
  }));
}

function renderResources(copy) {
  const cards = labContent.resources.map((item) => {
    const card = element("li", "resource-card");
    const imageAlt = localized(item.imageAlt);
    const visual = item.imageDetail
      ? linkedFigureImage(item.image, "resource-image", "", imageAlt, copy.openFullImage)
      : imageSlot(item.image, "resource-image", "", imageAlt);
    const media = element("div", "resource-media");
    if (item.imageProminent) media.classList.add("resource-media-prominent");
    media.append(visual);
    const body = element("div", "resource-body");
    body.append(element("h3", "", localized(item.title)),
      element("p", "resource-description", localized(item.description)));
    const link = element("a", "resource-link", copy[item.linkLabel]);
    link.href = item.url;
    const icon = element("span", "resource-arrow", item.url.startsWith("#") ? "→" : "↗");
    icon.setAttribute("aria-hidden", "true");
    link.append(icon);
    body.append(link);
    if (item.accessNote) body.append(element("p", "resource-access-note", copy[item.accessNote]));
    card.append(body, media);
    return card;
  });
  get("resource-list").replaceChildren(...cards);
}

function renderContact(copy) {
  const { email, exampleEmail, address, office, joinUs } = labContent.contact;
  const emailField = get("contact-email");
  if (email) {
    const link = element("a", "", email);
    link.href = "mailto:" + email;
    emailField.replaceChildren(link);
  } else {
    emailField.textContent = exampleEmail ? exampleEmail + " (" + copy.example + ")" : copy.emailPending;
  }
  get("contact-address").textContent = localized(address) || copy.addressPending;
  get("contact-office").textContent = localized(office);
  const opportunities = joinUs?.items ?? [];
  const list = get("join-us-options");
  list.replaceChildren(...opportunities.map(({ title, description }) => {
    const item = element("li", "");
    item.append(element("h4", "", localized(title)), element("p", "", localized(description)));
    return item;
  }));
  list.hidden = !opportunities.length;
  const intro = get("join-us-intro");
  intro.textContent = localized(joinUs?.note ?? joinUs);
  intro.hidden = !intro.textContent.trim();
  const joinUsEmail = get("join-us-email");
  joinUsEmail.hidden = !email;
  if (email) joinUsEmail.href = "mailto:" + email;
  else joinUsEmail.removeAttribute("href");
  get("join-us").hidden = list.hidden && intro.hidden;
}

function renderOverview(copy) {
  get("stats-team").textContent = labContent.team.reduce((sum, group) =>
    sum + group.members.filter(member => !member.placeholder).length, 0);
  get("stats-papers").textContent = labContent.publications.length;
  get("stats-projects").textContent = labContent.projects.length;
  get("stats-project-label").textContent = labContent.projectExamples ? copy.exampleProjects : copy.statsProjects;
  const { citations } = labContent;
  get("stats-citation").hidden = !citations;
  if (citations) {
    get("stats-citations").textContent = citations.count.toLocaleString(language === "zh" ? "zh-CN" : "en-US");
    const details = get("stats-citation-source");
    details.textContent = [citations.source, citations.asOf].filter(Boolean).join(" · ");
    details.hidden = !details.textContent;
  }

  if (labContent.contentUpdated) {
    const updated = new Date(labContent.contentUpdated);
    const year = new Intl.DateTimeFormat("en-US", { year: "numeric", timeZone: "Asia/Shanghai" }).format(updated);
    get("footer-credit").textContent = "© " + year + " " + localized(labContent.siteName);
    const stamp = get("last-updated");
    stamp.dateTime = labContent.contentUpdated;
    stamp.textContent = new Intl.DateTimeFormat(language === "zh" ? "zh-CN" : "en-US", {
      dateStyle: "long", timeZone: "Asia/Shanghai"
    }).format(updated);
    get("update-note").hidden = false;
  }
}

function render(nextLanguage) {
  language = nextLanguage;
  const copy = translations[language];
  document.documentElement.lang = language === "zh" ? "zh-CN" : "en";
  const siteName = localized(labContent.siteName);
  const affiliation = localized(labContent.affiliation);
  document.title = siteName + " | " + affiliation;
  document.querySelectorAll("[data-site-name]").forEach((node) => { node.textContent = siteName; });
  document.querySelectorAll("[data-site-affiliation]").forEach((node) => { node.textContent = affiliation; });
  document.querySelectorAll("[data-copy]").forEach((node) => {
    node.textContent = copy[node.dataset.copy];
  });
  document.querySelectorAll("[data-label]").forEach((node) => {
    const label = copy[node.dataset.label];
    node.setAttribute("aria-label", label);
  });
  document.querySelectorAll("[data-language]").forEach((button) => {
    button.setAttribute("aria-pressed", button.dataset.language === language);
  });
  const intro = localized(labContent.intro);
  const firstSentence = intro.search(/[。.!?]/) + 1 || intro.length;
  get("lab-intro").textContent = intro.slice(0, firstSentence);
  get("research-intro").textContent = intro.slice(firstSentence).trim();
  renderOverview(copy);
  renderNews(copy);
  renderTeam(copy);
  renderAlumni(copy);
  renderLife(labContent.life);
  renderProjects(copy);
  renderPublications(copy);
  renderResources(copy);
  renderContact(copy);
}

document.querySelectorAll("[data-language]").forEach((button) => {
  button.addEventListener("click", () => render(button.dataset.language));
});
closeDetail.addEventListener("click", () => detail.close());
newsToggle.addEventListener("click", () => {
  const opening = newsArchive.inert;
  if (opening) showNewsPage(0);
  newsArchive.inert = !opening;
  newsToggle.setAttribute("aria-expanded", String(opening));
  const copy = translations[language];
  newsToggle.textContent = opening ? copy.lessNews : copy.moreNews(olderNews.length);
});
archivePrevious.addEventListener("click", () => {
  showNewsPage(archivePage - 1);
  archiveTitle.focus();
});
archiveNext.addEventListener("click", () => {
  showNewsPage(archivePage + 1);
  archiveTitle.focus();
});
detail.addEventListener("click", (event) => {
  if (event.target === detail) detail.close();
});

const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

function initTeamWall() {
  const entries = labContent.life.filter(item => item.image);
  if (!entries.length) return;
  const wall = document.querySelector(".team-wall");
  const viewport = wall.querySelector(".team-wall-photos");
  const track = wall.querySelector(".team-wall-track");
  const canLoop = entries.length > 1;
  const repetitions = canLoop ? 3 : 1;
  const images = [];

  for (let copy = 0; copy < repetitions; copy += 1) {
    for (const entry of entries) {
      const image = imageSlot(entry.image, "team-wall-photo", "");
      if (entry.imageWidth && entry.imageHeight) {
        image.width = entry.imageWidth;
        image.height = entry.imageHeight;
      }
      images.push(image);
    }
  }
  track.append(...images);
  wall.hidden = false;

  const first = images[canLoop ? entries.length : 0];
  const next = images[entries.length * 2];
  let entered = !("IntersectionObserver" in window);
  let animation;
  let previousLayout;

  function layoutWall() {
    const width = viewport.clientWidth;
    if (!width) return;
    const left = first.offsetLeft + (first.offsetWidth - width) / 2;
    const span = next ? next.offsetLeft - first.offsetLeft : 0;
    const shouldMove = entered && !reducedMotion.matches && span >= width;
    const layout = [left, span, width, shouldMove].join(",");
    if (layout === previousLayout) return;
    previousLayout = layout;

    const start = `translateX(${-left}px)`;
    track.style.transform = start;
    animation?.cancel();
    animation = undefined;
    if (!shouldMove) return;
    const end = `translateX(${-left - span}px)`;
    const pixelsPerSecond = width < 640 ? 18 : 27;
    animation = track.animate([{ transform: start }, { transform: end }], {
      duration: span / pixelsPerSecond * 1000,
      delay: 2200,
      iterations: Infinity,
      easing: "linear",
      fill: "both"
    });
  }

  for (const image of images) image.addEventListener("load", layoutWall);
  if ("ResizeObserver" in window) new ResizeObserver(layoutWall).observe(viewport);
  else window.addEventListener("resize", layoutWall);
  reducedMotion.addEventListener("change", layoutWall);
  if (!entered) {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      entered = true;
      for (const image of images) image.loading = "eager";
      layoutWall();
    }, { threshold: 0.2 });
    observer.observe(viewport);
  }
  layoutWall();
}

const header = document.querySelector(".site-header");
const menu = get("menu-toggle");
const nav = get("main-nav");
const links = [...nav.querySelectorAll("a")];

function setMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
}
menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") !== "true"));
header.addEventListener("click", event => {
  if (event.target.closest("a, [data-language]")) setMenu(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menu.focus();
  }
});
function dismissMenu(event) {
  if (!header.contains(event.target)) setMenu(false);
}
document.addEventListener("pointerdown", dismissMenu);
document.addEventListener("focusin", dismissMenu);
matchMedia("(max-width: 62rem)").addEventListener("change", () => setMenu(false));

const pages = ["team", "publications", "resources", "news", "contact"];
let previousPage;
let pageEntrance;
function markCurrent(name) {
  for (const link of links) {
    if (link.hash === "#" + name) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}

function showPage() {
  const anchor = location.hash.slice(1);
  const page = anchor === "all-publications" ? "publications" : anchor;
  const home = !pages.includes(page);
  const currentPage = home && page !== "projects" ? "overview" : page;
  if (detail.open && previousPage !== currentPage) detail.close();
  get("home-page").hidden = !home;
  for (const name of pages) get(name).hidden = page !== name;
  markCurrent(currentPage);
  if (anchor === "projects" || anchor === "all-publications") {
    get(anchor).scrollIntoView({behavior: "instant"});
  } else {
    window.scrollTo({top: 0, behavior: "instant"});
  }
  if (previousPage && previousPage !== currentPage) {
    pageEntrance?.cancel();
    if (!reducedMotion.matches) {
      const incoming = currentPage === "overview" ? get("home-page")
        : currentPage === "projects" ? document.querySelector(".research-heading") : get(page);
      pageEntrance = incoming.animate(
        [{ opacity: 0.45, translate: "0 9px" }, { opacity: 1, translate: "0 0" }],
        { duration: 270, easing: "ease-out" }
      );
    }
  }
  previousPage = currentPage;
}
window.addEventListener("hashchange", showPage);
document.querySelector(".skip-link").addEventListener("click", event => {
  event.preventDefault();
  get("main").focus({preventScroll: true});
  window.scrollTo(0, 0);
});
window.addEventListener("scroll", () => {
  if (!get("home-page").hidden) {
    const inResearch = get("projects").getBoundingClientRect().top <= header.offsetHeight + 12;
    markCurrent(inResearch ? "projects" : "overview");
  }
}, {passive: true});

render("en");
initTeamWall();
showPage();
