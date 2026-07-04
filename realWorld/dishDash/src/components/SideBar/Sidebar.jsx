import './Sidebar.css';

const categories = [
  { name: 'All dishes', icon: '⭐' },
  { name: 'Starters', icon: '🥣' },
  { name: 'Main course', icon: '🍕' },
  { name: 'Desserts', icon: '🍨' },
  { name: 'Beverages', icon: '🥤' },
];

function Sidebar() {
  return (
    <aside className="sidebar">
      <p className="sidebar-label">Categories</p>
      <ul className="sidebar-list">
        {categories.map((cat) => (
          <li key={cat.name} className="sidebar-item">
            <span>{cat.icon}</span> {cat.name}
          </li>
        ))}
      </ul>

      <p className="sidebar-label">Filter</p>
      <label className="sidebar-filter">
        <input type="checkbox" /> Veg only
      </label>
      <label className="sidebar-filter">
        <input type="checkbox" /> Under ₹200
      </label>
    </aside>
  );
}

export default Sidebar;