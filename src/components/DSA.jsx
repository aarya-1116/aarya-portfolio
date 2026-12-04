function DSA() {
  return (
    <section className="dsa-section section-dark" id="dsa">
      <div className="section-heading">
        <p className="eyebrow">02 / THE LOGIC SIDE</p>
        <h2>Learning to think <span>in patterns.</span></h2>
      </div>

      <div className="dsa-content">
        <div className="dsa-intro">
          <p>
            I believe problem-solving is about understanding the logic,
            not memorising solutions. I practise DSA to become better at
            breaking complex problems into smaller ones.
          </p>
          <a
            href="https://leetcode.com/u/Aarya1611/"
            target="_blank"
            rel="noreferrer"
            className="text-link"
          >
            Find me on LeetCode ↗
          </a>
        </div>

        <div className="dsa-stat">
          <span className="stat-number">200+</span>
          <span className="stat-label">PROBLEMS SOLVED</span>
          <p>One problem, one new way of thinking.</p>
        </div>
      </div>

      <div className="dsa-topics">
        {["Arrays & Strings", "Hashing", "Two Pointers", "Sliding Window",
          "Binary Search", "Stacks & Queues", "Linked Lists", "Trees & Graphs",
          "Sorting Algorithms"].map((topic) => (
          <span className="topic-tag" key={topic}>{topic}</span>
        ))}
      </div>
    </section>
  );
}

export default DSA;