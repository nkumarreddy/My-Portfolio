export const profile = {
  name: 'Naveen Kumar T', email: 'nkreddy1303@gmail.com',
  github: 'https://github.com/nkumarreddy',
  linkedin: 'https://www.linkedin.com/in/naveen-kumar-t-699785328/',
  resume: '/Naveen_Kumar_Resume.pdf',
};
export const projects = [
  { id: 'pdf', number: '01', label: 'DOCUMENT INTELLIGENCE', title: 'Chat with PDF', short: 'Your documents. A conversation away.', description: 'Ask questions instead of searching a PDF page by page. Retrieves relevant content from the uploaded document and grounds answers in that context, with page citations designed to reduce unsupported responses.', detail: 'Combines text extraction, embeddings, hybrid search, and context-grounded answers with page citations. Includes authentication, document access control, and streaming responses.', tags: ['Next.js', 'TypeScript', 'RAG', 'Supabase'], github: 'https://github.com/nkumarreddy/chat-with-pdf', demo: 'https://chat-with-pdf-pied-alpha.vercel.app/', color: 'lavender' },
  { id: 'interview', number: '02', label: 'APPLIED AI / BACKEND', title: 'LLM Interview Evaluator', short: 'Better practice. More useful feedback.', description: 'Practice for a specific role by uploading a job description and resume, then choosing a difficulty level. Get tailored interview questions and AI feedback to identify gaps before the real interview.', detail: 'Owner-described workflow: upload a JD and resume, choose difficulty, answer tailored questions, and review feedback. The backend uses FastAPI and Together.ai, with Docker support.', tags: ['Python', 'FastAPI', 'LLMs', 'Docker'], github: 'https://github.com/nkumarreddy/llm-interview-evaluator', demo: '', color: 'peach' },
  { id: 'skylark', number: '03', label: 'BUSINESS INTELLIGENCE', title: 'Skylark BI Agent', short: 'From scattered data to clearer decisions.', description: 'Turns scattered monday.com work orders and deals into clear operational answers. Cleans inconsistent data and calculates pipeline, status, and sector metrics through a focused rule-based query engine.', detail: 'Connects monday.com board data with cleaning and analysis workflows. Surfaces pipeline health, sector analysis, operational KPIs, and open pipeline value in a Streamlit dashboard.', tags: ['Python', 'Pandas', 'Streamlit', 'MCP'], github: 'https://github.com/nkumarreddy/Skylark-BI-Agent', demo: 'https://skylark-bi-agent-8ukk.onrender.com/', color: 'mint' },
];
export const journey = [
  { year: '2021', kind: 'THE FOUNDATION', title: 'Small-town roots. Big curiosity.', place: 'SMHS · Bagepalli, Chikkaballapur', text: 'Completed schooling with 92%. The starting point of a journey that keeps unfolding.' },
  { year: '2021–23', kind: 'EDUCATION', title: 'Building the fundamentals.', place: 'Shantiniketans PU College', text: 'Completed higher secondary education with 91%.' },
  { year: '2023–27', kind: 'B.TECH · IN PROGRESS', title: 'Finding my direction in AI.', place: 'Amity University Bengaluru · CSE (AI & ML)', text: 'Current academic score: 86%. Exploring how software engineering and machine learning come together in useful applications.' },
  { year: '2024', kind: 'FIRST INTERNSHIP', title: 'Learning by doing.', place: 'Plasmid · AI/ML Virtual Intern · Apr–Jun', text: 'Worked on fake news detection, spam email classification, and clustering in Python.' },
  { year: '2025', kind: 'AI/ML INTERNSHIP', title: 'From models to working systems.', place: 'SACHA Engineering · Bengaluru · Jun–Aug', text: 'Contributed to an AI mock interview platform, REST APIs, video-to-text transcription, and resume data extraction. Worked with WebRTC and researched retrieval approaches.' },
  { year: '2026', kind: 'RESEARCH PUBLICATION', title: 'Exploring AI that respects privacy.', place: 'Coauthored book chapter · IIP Series', text: 'Studied federated deep learning, privacy technologies, communication efficiency, and real-world applications.' },
];
export const skills = [
  { label: 'Code & backend', items: ['Python', 'C++', 'TypeScript', 'FastAPI', 'REST APIs', 'Next.js'] },
  { label: 'AI & data', items: ['RAG', 'Embeddings', 'NLP', 'Scikit-learn', 'TensorFlow / Keras', 'Pandas', 'NumPy'] },
  { label: 'Tools & storage', items: ['Git / GitHub', 'Supabase', 'MySQL', 'ChromaDB', 'Streamlit', 'Render'] },
];
