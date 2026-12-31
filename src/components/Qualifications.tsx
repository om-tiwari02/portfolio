const skills = [
  ['Web development', 'React, Node.js, Express.js, MongoDB, REST APIs, Vite and Tailwind CSS'],
  ['Generative AI', 'Prompt engineering, Groq and other LLM APIs (basic), AI-assisted development with Claude, Codex, Gemini and Antigravity'],
  ['Languages & tools', 'Java, Git, GitHub and VS Code'],
  ['Product skills', 'Product planning, creative and analytical thinking, problem solving and presentation'],
  ['Currently learning', 'Python and retrieval-augmented generation (RAG)'],
]

export default function Qualifications() {
  return (
    <>
      <section id="skills" className="wrap block-section split">
        <h2>My <em>skills</em></h2>
        <dl>
          {skills.map(([name, detail]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{detail}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section id="education" className="wrap block-section split">
        <h2>My <em>education</em></h2>
        <div>
          <p className="category">Expected 2028</p>
          <h3>B.Tech in Computer Science &amp; Engineering</h3>
          <p>Oriental Institute of Science &amp; Technology (OIST), Bhopal</p>
          <ul className="grades">
            <li>CGPA <strong>7.09</strong></li>
            <li>Class XII <strong>71.6%</strong></li>
            <li>Class X <strong>86.6%</strong></li>
          </ul>
        </div>
      </section>
    </>
  )
}
