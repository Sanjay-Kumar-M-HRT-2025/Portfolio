import { useState } from 'react';
import { SKILLS } from '../data/siteContent';

export default function SkillsSection() {
  const [active, setActive] = useState(SKILLS[0].items[0]);
  const [activeName, activeNote] = active;

  return (
    <section id="skills" className="section shell">
      <h2>What I build with</h2>
      <div className="skills">
        {SKILLS.map((group) => (
          <div key={group.label} className="skill-group">
            <h3>{group.label}</h3>
            <ul>
              {group.items.map((item) => (
                <li key={item[0]}>
                  <button
                    type="button"
                    aria-pressed={item[0] === activeName}
                    onPointerEnter={() => setActive(item)}
                    onFocus={() => setActive(item)}
                    onClick={() => setActive(item)}
                  >
                    {item[0]}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <p className="skill-note" aria-live="polite">
          <strong>{activeName}</strong> {activeNote}
        </p>
      </div>
    </section>
  );
}
