
import { r as React, j as e } from "./vendor-react-Ux0UbkiD.js";
import { N as Navbar, F as Footer } from "./index-BuW3eo45.js";

/* -------------------- SAMPLE BLOG ARTICLES -------------------- */

const initialArticles = [
  {
    id: 1,
    category: "Technology",
    date: "November 25, 2026",
    readTime: "6 min read",
    title: "How Artificial Intelligence Is Transforming the Future of Education",
    excerpt:
      "Discover how AI-powered learning, personalized recommendations and intelligent tools are changing the way students learn and prepare for their careers.",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1100&q=85",
    author: "Space9 Editorial Team",
    content: [
      "Artificial Intelligence is changing education by making learning more personalized, accessible and interactive. Students can now use intelligent tools to understand difficult concepts, practice skills and explore new subjects.",
      "AI-powered learning platforms can analyze a learner's progress and suggest topics that need more attention. This helps students follow a learning path that better matches their individual needs.",
      "AI does not replace teachers or independent thinking. Instead, it can support educators and students by providing additional learning resources, feedback and opportunities to practice.",
      "As technology continues to evolve, developing digital literacy, problem-solving skills and responsible AI usage will become increasingly important."
    ]
  },
  {
    id: 2,
    category: "Career",
    date: "November 22, 2026",
    readTime: "5 min read",
    title: "7 Essential Skills Every Engineering Student Should Develop",
    excerpt:
      "Technical knowledge is important, but communication, problem-solving and teamwork can make a real difference in your professional journey.",
    image:
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1100&q=85",
    author: "Space9 Career Team",
    content: [
      "Engineering students need a combination of technical and professional skills to prepare for the workplace. Learning programming languages and understanding core concepts are important foundations.",
      "Problem-solving helps you break complex challenges into smaller tasks. Communication helps you explain your ideas clearly, while teamwork prepares you to collaborate on real projects.",
      "Other valuable skills include time management, adaptability, critical thinking and continuous learning.",
      "Build these skills through projects, internships, coding practice, presentations and participation in technical communities."
    ]
  },
  {
    id: 3,
    category: "Programming",
    date: "November 19, 2026",
    readTime: "7 min read",
    title: "Python for Beginners: Your First Step into Programming",
    excerpt:
      "Start your programming journey with Python. Explore its simple syntax, practical applications and the fundamentals every beginner should know.",
    image:
      "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?auto=format&fit=crop&w=1100&q=85",
    author: "Space9 Learning Team",
    content: [
      "Python is a popular programming language known for its readable syntax and wide range of applications. It is used in web development, automation, data analysis, artificial intelligence and more.",
      "Beginners can start by understanding variables, data types, conditional statements, loops and functions. Practice each concept with small programs before moving to larger projects.",
      "Once you understand the basics, try building a calculator, a quiz application or a simple task manager.",
      "The best way to learn programming is through consistent practice. Write code, test it, understand errors and improve your solutions."
    ]
  },
  {
    id: 4,
    category: "Technology",
    date: "November 15, 2026",
    readTime: "6 min read",
    title: "Understanding Cloud Computing and Its Real-World Applications",
    excerpt:
      "Learn how cloud computing makes it possible to store data, run applications and access computing resources over the internet.",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1100&q=85",
    author: "Space9 Technology Team",
    content: [
      "Cloud computing provides computing resources such as storage, servers, databases and software through the internet.",
      "Instead of managing all infrastructure locally, organizations can use cloud services to host applications, store files and scale resources according to demand.",
      "Common cloud service models include Infrastructure as a Service, Platform as a Service and Software as a Service.",
      "Understanding cloud computing is useful for students interested in software development, IT infrastructure, cybersecurity and modern application deployment."
    ]
  },
  {
    id: 5,
    category: "Career",
    date: "November 12, 2026",
    readTime: "5 min read",
    title: "How to Build a Strong Resume as a College Student",
    excerpt:
      "Learn how to present your education, technical skills, academic projects and achievements in a clear and professional resume.",
    image:
      "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1100&q=85",
    author: "Space9 Career Team",
    content: [
      "A good student resume communicates your abilities and potential clearly. You do not need years of work experience to create a strong resume.",
      "Begin with your contact details, education, technical skills and academic projects. Describe projects by explaining the problem, technologies used and your contribution.",
      "Include internships, certifications, competitions and relevant extracurricular activities when they demonstrate useful skills.",
      "Keep the layout consistent, use clear language and customize your resume for the opportunity you are applying for."
    ]
  },
  {
    id: 6,
    category: "Learning",
    date: "November 8, 2026",
    readTime: "4 min read",
    title: "Effective Study Techniques for Better Learning",
    excerpt:
      "Explore practical study strategies such as active recall, spaced repetition and focused study sessions to improve your learning routine.",
    image:
      "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1100&q=85",
    author: "Space9 Learning Team",
    content: [
      "Effective studying is not just about spending more time with books. It is about using methods that help you understand and remember information.",
      "Active recall means trying to remember information without immediately looking at your notes. Spaced repetition means reviewing topics at planned intervals.",
      "Breaking large topics into smaller goals can make studying more manageable. Short, focused sessions with regular breaks can also help maintain concentration.",
      "Review your progress regularly and choose study techniques that support your learning goals."
    ]
  }
];

const categories = [
  "All",
  "Technology",
  "Career",
  "Programming",
  "Learning"
];

/* -------------------- BLOG PAGE STYLES -------------------- */

const css = `
.blog-page {
  background: #F5F8FF;
  color: #172554;
  min-height: 100vh;
  font-family: inherit;
}
.blog-page * {
  box-sizing: border-box;
}

/* HERO */
.blog-hero {
  position: relative;
  overflow: hidden;
  padding: 88px 24px 115px;
  color: #FFFFFF;
  background: linear-gradient(120deg,#102A56,#1D4ED8 58%,#2563EB);
}
.blog-hero:before {
  content: "";
  position: absolute;
  width: 430px;
  height: 430px;
  border-radius: 50%;
  right: -110px;
  top: -240px;
  background: rgba(147,197,253,.20);
  box-shadow: 0 0 100px rgba(96,165,250,.18);
}
.blog-hero:after {
  content: "";
  position: absolute;
  width: 300px;
  height: 300px;
  border-radius: 50%;
  left: 40%;
  bottom: -245px;
  background: rgba(255,255,255,.09);
}
.blog-hero-inner {
  max-width: 1160px;
  margin: auto;
  position: relative;
  z-index: 1;
}
.blog-kicker {
  display: inline-block;
  padding: 9px 16px;
  border-radius: 30px;
  background: rgba(255,255,255,.13);
  border: 1px solid rgba(255,255,255,.27);
  color: #FFFFFF;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 1.5px;
  text-transform: uppercase;
}
.blog-hero h1 {
  max-width: 800px;
  margin: 25px 0 17px;
  color: #FFFFFF;
  font-size: clamp(42px,6vw,68px);
  line-height: 1.08;
  letter-spacing: -2px;
  font-weight: 850;
}
.blog-hero p {
  max-width: 680px;
  margin: 0;
  color: #EAF2FF;
  font-size: 17px;
  line-height: 1.85;
}
.blog-hero-note {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 27px;
}
.blog-hero-note span {
  padding: 10px 15px;
  border: 1px solid rgba(255,255,255,.23);
  border-radius: 9px;
  background: rgba(255,255,255,.10);
  color: #FFFFFF;
  font-size: 13px;
  font-weight: 700;
}

/* MAIN CONTAINER */
.blog-container {
  max-width: 1160px;
  margin: -42px auto 0;
  padding: 0 24px 75px;
  position: relative;
  z-index: 2;
}

/* FEATURED ARTICLE */
.blog-featured {
  display: grid;
  grid-template-columns: 1.05fr 1fr;
  overflow: hidden;
  border-radius: 20px;
  background: #FFFFFF;
  border: 1px solid #DBEAFE;
  box-shadow: 0 18px 55px rgba(37,99,235,.12);
}
.blog-featured-image {
  min-height: 340px;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.blog-featured-content {
  padding: 38px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
}
.blog-tag {
  display: inline-block;
  color: #1D4ED8;
  background: #DBEAFE;
  padding: 7px 12px;
  border-radius: 30px;
  font-size: 11px;
  font-weight: 850;
  letter-spacing: .6px;
  text-transform: uppercase;
}
.blog-featured-content h2 {
  margin: 17px 0 13px;
  color: #172554;
  font-size: clamp(23px,3vw,32px);
  line-height: 1.3;
  font-weight: 850;
}
.blog-featured-content p {
  color: #475569;
  font-size: 14px;
  line-height: 1.85;
  margin: 0 0 19px;
}
.blog-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 13px;
  color: #64748B;
  font-size: 12px;
  margin-bottom: 20px;
}
.blog-button {
  border: 0;
  border-radius: 9px;
  padding: 13px 20px;
  background: linear-gradient(135deg,#1D4ED8,#2563EB);
  color: #FFFFFF;
  font-size: 13px;
  font-weight: 800;
  cursor: pointer;
  transition: .2s ease;
}
.blog-button:hover {
  background: #102A56;
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(37,99,235,.20);
}

/* SECTION HEADING AND SEARCH */
.blog-section-heading {
  display: flex;
  justify-content: space-between;
  align-items: end;
  flex-wrap: wrap;
  gap: 15px;
  margin: 62px 0 23px;
}
.blog-section-heading small {
  color: #1D4ED8;
  font-size: 11px;
  font-weight: 850;
  letter-spacing: 1.5px;
  text-transform: uppercase;
}
.blog-section-heading h2 {
  color: #172554;
  font-size: 30px;
  font-weight: 850;
  margin: 7px 0 0;
}
.blog-search {
  width: min(100%,310px);
}
.blog-search input {
  width: 100%;
  padding: 14px 16px;
  border: 1px solid #CBD5E1;
  border-radius: 10px;
  background: #FFFFFF;
  outline: none;
  color: #172554;
  font: inherit;
  font-size: 13px;
}
.blog-search input::placeholder {
  color: #64748B;
  opacity: 1;
}
.blog-search input:focus {
  border-color: #2563EB;
  box-shadow: 0 0 0 3px rgba(37,99,235,.10);
}

/* CATEGORY FILTERS */
.blog-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 9px;
  margin-bottom: 25px;
}
.blog-filter {
  padding: 10px 17px;
  border: 1px solid #CBD5E1;
  border-radius: 30px;
  background: #FFFFFF;
  color: #334155;
  font-size: 12px;
  font-weight: 750;
  cursor: pointer;
  transition: .2s;
}
.blog-filter:hover,
.blog-filter.active {
  background: #1D4ED8;
  border-color: #1D4ED8;
  color: #FFFFFF;
}

/* ARTICLE CARDS */
.blog-grid {
  display: grid;
  grid-template-columns: repeat(3,minmax(0,1fr));
  gap: 23px;
}
.blog-card {
  overflow: hidden;
  background: #FFFFFF;
  border: 1px solid #DBEAFE;
  border-radius: 16px;
  box-shadow: 0 7px 24px rgba(37,99,235,.055);
  transition: .25s ease;
  display: flex;
  flex-direction: column;
}
.blog-card:hover {
  transform: translateY(-5px);
  border-color: #93C5FD;
  box-shadow: 0 16px 35px rgba(37,99,235,.12);
}
.blog-card-image-wrap {
  height: 190px;
  overflow: hidden;
  background: #DBEAFE;
}
.blog-card-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform .4s ease;
}
.blog-card:hover .blog-card-image {
  transform: scale(1.05);
}
.blog-card-body {
  padding: 22px;
  display: flex;
  flex-direction: column;
  flex: 1;
}
.blog-card-body h3 {
  color: #172554;
  font-size: 18px;
  line-height: 1.45;
  font-weight: 850;
  margin: 13px 0 10px;
}
.blog-card-body p {
  color: #475569;
  font-size: 13px;
  line-height: 1.8;
  margin: 0 0 17px;
}
.blog-card-author {
  color: #475569;
  font-size: 12px;
  font-weight: 700;
  margin-bottom: 12px;
}
.blog-card-bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  margin-top: auto;
  padding-top: 15px;
  border-top: 1px solid #E2E8F0;
}
.blog-card-bottom span {
  color: #64748B;
  font-size: 11px;
}
.blog-read-link {
  border: 0;
  background: none;
  color: #1D4ED8;
  font-size: 12px;
  font-weight: 850;
  cursor: pointer;
  padding: 5px 0;
}
.blog-read-link:hover {
  color: #102A56;
}

/* EMPTY SEARCH */
.blog-empty {
  padding: 45px 20px;
  text-align: center;
  background: #FFFFFF;
  border: 1px solid #DBEAFE;
  border-radius: 15px;
  color: #475569;
}
.blog-empty h3 {
  color: #172554;
}

/* AUTHOR DASHBOARD */
.blog-author {
  margin-top: 65px;
  padding: 34px;
  border: 1px solid #BFDBFE;
  border-radius: 18px;
  background: #FFFFFF;
  box-shadow: 0 10px 35px rgba(37,99,235,.08);
}
.blog-author-heading {
  margin-bottom: 25px;
}
.blog-author-heading small {
  color: #1D4ED8;
  font-size: 11px;
  font-weight: 850;
  letter-spacing: 1.5px;
  text-transform: uppercase;
}
.blog-author h2 {
  color: #172554;
  font-size: 27px;
  margin: 8px 0;
  font-weight: 850;
}
.blog-author-heading p {
  color: #475569;
  margin: 0;
  font-size: 14px;
  line-height: 1.7;
}
.blog-author-form {
  display: grid;
  grid-template-columns: repeat(2,minmax(0,1fr));
  gap: 18px;
}
.blog-author-field {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.blog-author-field.full {
  grid-column: 1 / -1;
}
.blog-author-field label {
  color: #1E293B;
  font-size: 13px;
  font-weight: 800;
}
.blog-author-field input,
.blog-author-field select,
.blog-author-field textarea {
  width: 100%;
  padding: 13px 14px;
  border: 1px solid #CBD5E1;
  border-radius: 9px;
  background: #FFFFFF;
  color: #172554;
  font: inherit;
  font-size: 14px;
  outline: none;
}
.blog-author-field input::placeholder,
.blog-author-field textarea::placeholder {
  color: #64748B;
  opacity: 1;
}
.blog-author-field input:focus,
.blog-author-field select:focus,
.blog-author-field textarea:focus {
  border-color: #2563EB;
  box-shadow: 0 0 0 3px rgba(37,99,235,.12);
}
.blog-author-field textarea {
  min-height: 145px;
  resize: vertical;
  line-height: 1.7;
}
.blog-publish-button {
  grid-column: 1 / -1;
  justify-self: start;
  border: 0;
  border-radius: 9px;
  padding: 14px 23px;
  background: #1D4ED8;
  color: #FFFFFF;
  font-size: 14px;
  font-weight: 850;
  cursor: pointer;
  transition: .2s;
}
.blog-publish-button:hover {
  background: #102A56;
  transform: translateY(-2px);
}
.blog-author-message {
  grid-column: 1 / -1;
  color: #166534;
  background: #DCFCE7;
  border: 1px solid #86EFAC;
  border-radius: 8px;
  padding: 12px;
  font-size: 13px;
}

/* CALL TO ACTION */
.blog-cta {
  margin-top: 65px;
  padding: 43px 35px;
  border-radius: 18px;
  text-align: center;
  background: linear-gradient(120deg,#102A56,#1D4ED8,#2563EB);
  color: #FFFFFF;
  position: relative;
  overflow: hidden;
}
.blog-cta h2 {
  color: #FFFFFF;
  font-size: clamp(24px,4vw,34px);
  margin: 0 0 12px;
  font-weight: 850;
}
.blog-cta p {
  max-width: 600px;
  margin: 0 auto 23px;
  color: #FFFFFF;
  font-size: 14px;
  line-height: 1.8;
}
.blog-cta a {
  display: inline-block;
  text-decoration: none;
  background: #FFFFFF;
  color: #1D4ED8;
  padding: 13px 22px;
  border-radius: 9px;
  font-size: 13px;
  font-weight: 850;
  transition: .2s;
}
.blog-cta a:hover {
  transform: translateY(-2px);
  background: #DBEAFE;
}

/* FULL ARTICLE VIEW */
.blog-article-view {
  max-width: 850px;
  margin: 0 auto;
  background: #FFFFFF;
  border: 1px solid #DBEAFE;
  border-radius: 18px;
  padding: 35px;
  box-shadow: 0 12px 35px rgba(37,99,235,.08);
}
.blog-article-view h2 {
  color: #172554;
  font-size: clamp(27px,4vw,39px);
  line-height: 1.25;
  margin: 17px 0;
}
.blog-article-view .blog-article-image {
  width: 100%;
  max-height: 390px;
  object-fit: cover;
  border-radius: 13px;
  margin: 15px 0 22px;
}
.blog-article-view p {
  color: #334155;
  font-size: 15px;
  line-height: 2;
  margin: 15px 0;
}
.blog-back {
  border: 0;
  background: #EFF6FF;
  color: #1D4ED8;
  padding: 11px 16px;
  border-radius: 8px;
  font-weight: 800;
  cursor: pointer;
  margin-bottom: 15px;
}
.blog-back:hover {
  background: #DBEAFE;
}

/* RESPONSIVE */
@media(max-width:900px) {
  .blog-grid {
    grid-template-columns: repeat(2,minmax(0,1fr));
  }
  .blog-featured {
    grid-template-columns: 1fr;
  }
  .blog-featured-image {
    height: 300px;
  }
}
@media(max-width:600px) {
  .blog-hero {
    padding: 60px 20px 82px;
  }
  .blog-hero h1 {
    font-size: 43px;
    letter-spacing: -1px;
  }
  .blog-hero p {
    font-size: 15px;
  }
  .blog-container {
    padding: 0 14px 50px;
  }
  .blog-featured-content {
    padding: 24px;
  }
  .blog-featured-image {
    height: 220px;
    min-height: 220px;
  }
  .blog-section-heading {
    margin-top: 45px;
  }
  .blog-section-heading h2 {
    font-size: 25px;
  }
  .blog-search {
    width: 100%;
  }
  .blog-grid {
    grid-template-columns: 1fr;
  }
  .blog-card-image-wrap {
    height: 210px;
  }
  .blog-author {
    padding: 22px;
  }
  .blog-author-form {
    grid-template-columns: 1fr;
  }
  .blog-author-field.full,
  .blog-publish-button,
  .blog-author-message {
    grid-column: 1;
  }
  .blog-cta {
    padding: 32px 20px;
    margin-top: 45px;
  }
  .blog-article-view {
    padding: 22px;
  }
}
`;

/* -------------------- BLOG PAGE COMPONENT -------------------- */

function BlogPage() {
  const [blogPosts, setBlogPosts] = React.useState(initialArticles);
  const [search, setSearch] = React.useState("");
  const [activeCategory, setActiveCategory] = React.useState("All");
  const [selectedArticle, setSelectedArticle] = React.useState(null);
  const [authorMessage, setAuthorMessage] = React.useState("");

  const [newPost, setNewPost] = React.useState({
    title: "",
    author: "",
    category: "Technology",
    excerpt: "",
    image: "",
    content: ""
  });

  /* FILTER ARTICLES */
  const filteredArticles = blogPosts.filter((article) => {
    const matchesCategory =
      activeCategory === "All" ||
      article.category === activeCategory;

    const searchText = search.trim().toLowerCase();

    const matchesSearch =
      !searchText ||
      article.title.toLowerCase().includes(searchText) ||
      article.excerpt.toLowerCase().includes(searchText) ||
      article.category.toLowerCase().includes(searchText) ||
      article.author.toLowerCase().includes(searchText);

    return matchesCategory && matchesSearch;
  });

  /* OPEN FULL ARTICLE */
  const openArticle = (article) => {
    setSelectedArticle(article);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  /* RETURN TO BLOG LIST */
  const goBack = () => {
    setSelectedArticle(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  /* UPDATE FORM FIELDS */
  const updateNewPost = (field, value) => {
    setNewPost((previous) => ({
      ...previous,
      [field]: value
    }));
  };

  /* PUBLISH ARTICLE */
  const handlePublish = (event) => {
    event.preventDefault();

    const title = newPost.title.trim();
    const author = newPost.author.trim();
    const excerpt = newPost.excerpt.trim();
    const content = newPost.content
      .split("\n")
      .map((paragraph) => paragraph.trim())
      .filter((paragraph) => paragraph.length > 0);

    if (!title || !author || !excerpt || content.length === 0) {
      setAuthorMessage("Please complete all required fields.");
      return;
    }

    const post = {
      id: Date.now(),
      title: title,
      author: author,
      category: newPost.category,
      excerpt: excerpt,
      image: newPost.image.trim() ||
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1100&q=85",
      date: new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric"
      }),
      readTime: "New article",
      content: content
    };

    setBlogPosts((previous) => [post, ...previous]);
    setNewPost({
      title: "",
      author: "",
      category: "Technology",
      excerpt: "",
      image: "",
      content: ""
    });
    setActiveCategory("All");
    setSearch("");
    setSelectedArticle(null);
    setAuthorMessage("Your article has been published successfully!");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const featured = blogPosts[0];

  return e.jsxs("div", {
    className: "blog-page",
    children: [
      e.jsx("style", {
        children: css
      }),

      e.jsx(Navbar, {}),

      /* HERO SECTION */
      e.jsx("header", {
        className: "blog-hero",
        children: e.jsxs("div", {
          className: "blog-hero-inner",
          children: [
            e.jsx("span", {
  className: "blog-kicker",
  style: {
    color: "#2563EB"
  },
  children: "SPACE9-CLOUD / INSIGHTS"
}),

            e.jsx("h1", {
              children: selectedArticle
                ? "Explore the Article"
                : "Ideas That Inspire. Knowledge That Grows."
            }),

            e.jsx("p", {
              children: selectedArticle
                ? "Explore insights, practical knowledge and ideas from the Space9 community."
                : "Explore technology, programming, career guidance and learning insights designed to help you grow."
            }),
            e.jsxs("div", {
            className: "blog-hero-note",
            children: [
            e.jsx("span", {
            style: { color: "#2563EB" },
            children: "Technology & Innovation"
            }),
            e.jsx("span", {
            style: { color: "#2563EB" },
            children: "Career & Learning"
          }),
            e.jsx("span", {
            style: { color: "#2563EB" },
            children: "Ideas for Your Future"
          })
        ]
     })
    ]
  })
}),
            
            

      /* MAIN PAGE */
      e.jsx("main", {
        className: "blog-container",

        children: selectedArticle
          ? e.jsxs("article", {
              className: "blog-article-view",

              children: [
                e.jsx("button", {
                  className: "blog-back",
                  onClick: goBack,
                  children: "← Back to all articles"
                }),

                e.jsx("div", {
                  children: e.jsx("span", {
                    className: "blog-tag",
                    children: selectedArticle.category
                  })
                }),

                e.jsx("h2", {
                  children: selectedArticle.title
                }),

                e.jsxs("div", {
                  className: "blog-meta",
                  children: [
                    e.jsx("span", {
                      children: "By " + selectedArticle.author
                    }),
                    e.jsx("span", {
                      children: selectedArticle.date
                    }),
                    e.jsx("span", {
                      children: selectedArticle.readTime
                    })
                  ]
                }),

                e.jsx("img", {
                  className: "blog-article-image",
                  src: selectedArticle.image,
                  alt: selectedArticle.title
                }),

                ...selectedArticle.content.map((paragraph, index) =>
                  e.jsx("p", {
                    children: paragraph
                  }, index)
                ),

                e.jsx("button", {
                  className: "blog-back",
                  onClick: goBack,
                  children: "← Explore more articles"
                })
              ]
            })

          : e.jsxs("div", {
              children: [
                /* FEATURED ARTICLE */
                featured
                  ? e.jsxs("section", {
                      className: "blog-featured",
                      children: [
                        e.jsx("img", {
                          className: "blog-featured-image",
                          src: featured.image,
                          alt: featured.title
                        }),

                        e.jsxs("div", {
                          className: "blog-featured-content",
                          children: [
                            e.jsx("span", {
                              className: "blog-tag",
                              children: "FEATURED ARTICLE"
                            }),

                            e.jsx("h2", {
                              children: featured.title
                            }),

                            e.jsx("p", {
                              children: featured.excerpt
                            }),

                            e.jsxs("div", {
                              className: "blog-meta",
                              children: [
                                e.jsx("span", {
                                  children: "By " + featured.author
                                }),
                                e.jsx("span", {
                                  children: featured.date
                                }),
                                e.jsx("span", {
                                  children: featured.readTime
                                })
                              ]
                            }),

                            e.jsx("button", {
                              className: "blog-button",
                              onClick: () => openArticle(featured),
                              children: "Read Featured Article →"
                            })
                          ]
                        })
                      ]
                    })
                  : null,

                /* BLOG HEADING AND SEARCH */
                e.jsxs("div", {
                  className: "blog-section-heading",
                  children: [
                    e.jsxs("div", {
                      children: [
                        e.jsx("small", {
                          children: "THE SPACE9 JOURNAL"
                        }),
                        e.jsx("h2", {
                          children: "Latest Articles"
                        })
                      ]
                    }),

                    e.jsx("div", {
                      className: "blog-search",
                      children: e.jsx("input", {
                        type: "search",
                        placeholder: "Search articles or authors...",
                        value: search,
                        onChange: (event) => setSearch(event.target.value),
                        "aria-label": "Search articles"
                      })
                    })
                  ]
                }),

                /* CATEGORY FILTERS */
                e.jsx("div", {
                  className: "blog-filters",

                  children: categories.map((category) =>
                    e.jsx("button", {
                      className:
                        "blog-filter" +
                        (activeCategory === category ? " active" : ""),

                      onClick: () => setActiveCategory(category),

                      children: category
                    }, category)
                  )
                }),

                /* ARTICLE GRID */
                filteredArticles.length > 0
                  ? e.jsx("div", {
                      className: "blog-grid",

                      children: filteredArticles.map((article) =>
                        e.jsxs("article", {
                          className: "blog-card",

                          children: [
                            e.jsx("div", {
                              className: "blog-card-image-wrap",
                              children: e.jsx("img", {
                                className: "blog-card-image",
                                src: article.image,
                                alt: article.title,
                                loading: "lazy"
                              })
                            }),

                            e.jsxs("div", {
                              className: "blog-card-body",

                              children: [
                                e.jsx("span", {
                                  className: "blog-tag",
                                  children: article.category
                                }),

                                e.jsx("h3", {
                                  children: article.title
                                }),

                                e.jsx("p", {
                                  children: article.excerpt
                                }),

                                e.jsx("div", {
                                  className: "blog-card-author",
                                  children: "By " + article.author
                                }),

                                e.jsxs("div", {
                                  className: "blog-card-bottom",

                                  children: [
                                    e.jsx("span", {
                                      children: article.readTime
                                    }),

                                    e.jsx("button", {
                                      className: "blog-read-link",
                                      onClick: () => openArticle(article),
                                      children: "Read Article →"
                                    })
                                  ]
                                })
                              ]
                            })
                          ]
                        }, article.id)
                      )
                    })

                  : e.jsxs("div", {
                      className: "blog-empty",
                      children: [
                        e.jsx("h3", {
                          children: "No articles found"
                        }),

                        e.jsx("p", {
                          children: "Try another search term or select a different category."
                        }),

                        e.jsx("button", {
                          className: "blog-button",

                          onClick: () => {
                            setSearch("");
                            setActiveCategory("All");
                          },

                          children: "Clear Filters"
                        })
                      ]
                    }),

                /* AUTHOR DASHBOARD */
                e.jsxs("section", {
                  className: "blog-author",

                  children: [
                    e.jsxs("div", {
                      className: "blog-author-heading",
                      children: [
                        e.jsx("small", {
                          children: "CREATE & SHARE"
                        }),

                        e.jsx("h2", {
                          children: "Author Dashboard"
                        }),

                        e.jsx("p", {
                          children: "Share your knowledge with the Space9 community. Write an article and publish it on the blog."
                        })
                      ]
                    }),

                    e.jsxs("form", {
                      className: "blog-author-form",
                      onSubmit: handlePublish,

                      children: [
                        /* TITLE */
                        e.jsxs("div", {
                          className: "blog-author-field",
                          children: [
                            e.jsx("label", {
                              children: "Article Title *"
                            }),

                            e.jsx("input", {
                              type: "text",
                              required: true,
                              maxLength: 120,
                              placeholder: "Enter your blog title",
                              value: newPost.title,

                              onChange: (event) =>
                                updateNewPost("title", event.target.value)
                            })
                          ]
                        }),

                        /* AUTHOR NAME */
                        e.jsxs("div", {
                          className: "blog-author-field",
                          children: [
                            e.jsx("label", {
                              children: "Author Name *"
                            }),

                            e.jsx("input", {
                              type: "text",
                              required: true,
                              maxLength: 70,
                              placeholder: "Enter author name",
                              value: newPost.author,

                              onChange: (event) =>
                                updateNewPost("author", event.target.value)
                            })
                          ]
                        }),

                        /* CATEGORY */
                        e.jsxs("div", {
                          className: "blog-author-field",
                          children: [
                            e.jsx("label", {
                              children: "Article Category *"
                            }),

                            e.jsxs("select", {
                              value: newPost.category,

                              onChange: (event) =>
                                updateNewPost("category", event.target.value),

                              children: [
                                e.jsx("option", {
                                  value: "Technology",
                                  children: "Technology"
                                }),

                                e.jsx("option", {
                                  value: "Career",
                                  children: "Career"
                                }),

                                e.jsx("option", {
                                  value: "Programming",
                                  children: "Programming"
                                }),

                                e.jsx("option", {
                                  value: "Learning",
                                  children: "Learning"
                                })
                              ]
                            })
                          ]
                        }),

                        /* IMAGE URL */
                        e.jsxs("div", {
                          className: "blog-author-field",
                          children: [
                            e.jsx("label", {
                              children: "Cover Image URL (Optional)"
                            }),

                            e.jsx("input", {
                              type: "url",
                              placeholder: "https://example.com/image.jpg",
                              value: newPost.image,

                              onChange: (event) =>
                                updateNewPost("image", event.target.value)
                            })
                          ]
                        }),

                        /* SHORT DESCRIPTION */
                        e.jsxs("div", {
                          className: "blog-author-field full",
                          children: [
                            e.jsx("label", {
                              children: "Short Description *"
                            }),

                            e.jsx("textarea", {
                              required: true,
                              maxLength: 350,
                              placeholder: "Write a short introduction to your article...",
                              value: newPost.excerpt,

                              onChange: (event) =>
                                updateNewPost("excerpt", event.target.value)
                            })
                          ]
                        }),

                        /* FULL CONTENT */
                        e.jsxs("div", {
                          className: "blog-author-field full",
                          children: [
                            e.jsx("label", {
                              children: "Full Article Content *"
                            }),

                            e.jsx("textarea", {
                              required: true,
                              placeholder: "Write your complete article here. Leave a blank line between paragraphs.",
                              value: newPost.content,

                              onChange: (event) =>
                                updateNewPost("content", event.target.value)
                            })
                          ]
                        }),

                        /* PUBLISH BUTTON */
                        e.jsx("button", {
                          type: "submit",
                          className: "blog-publish-button",
                          children: "Publish Article →"
                        }),

                        /* STATUS MESSAGE */
                        authorMessage
                          ? e.jsx("div", {
                              className: "blog-author-message",
                              children: authorMessage
                            })
                          : null
                      ]
                    })
                  ]
                }),

                /* CALL TO ACTION */
                
e.jsxs("section", {
  style: {
    background: "#EAF3FF",
    padding: "65px 24px",
    borderRadius: "20px",
    textAlign: "center",
    margin: "50px 0"
  },
  children: [
    e.jsx("h2", {
      style: {
        color: "#102A56",
        fontSize: "clamp(28px, 4vw, 40px)",
        fontWeight: "700",
        marginBottom: "16px"
      },
      children: "Our Learning Journey Starts Here"
    }),
    e.jsx("p", {
      style: {
        color: "#475569",
        fontSize: "17px",
        lineHeight: "1.7",
        maxWidth: "700px",
        margin: "0 auto 28px"
      },
      children: "Keep exploring, keep learning and take the next step towards your goals with Space9-Cloud."
    }),
    e.jsx("a", {
      href: "/programs",
      style: {
        display: "inline-block",
        background: "#2563EB",
        color: "#FFFFFF",
        padding: "14px 30px",
        borderRadius: "8px",
        textDecoration: "none",
        fontWeight: "600",
        fontSize: "16px"
      },
      children: "Explore Our Programs →"
                         })
                       ]
                    })
                 ]
            })
      }),

      e.jsx(Footer, {})
    ]
  });
}

export { BlogPage };
