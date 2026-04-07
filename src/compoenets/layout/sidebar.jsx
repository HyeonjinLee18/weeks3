function Sidebar({ menuItems }) {
  return (
    <aside>
      {menuItems.map((item) => (
        <div key={item.id}>{item.label}</div>
      ))}
    </aside>
  );
}