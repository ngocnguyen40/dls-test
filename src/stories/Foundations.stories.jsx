import '../tokens.css';

const colors = [
  ['primary', '--dls-color-primary'],
  ['primary-hover', '--dls-color-primary-hover'],
  ['primary-pressed', '--dls-color-primary-pressed'],
  ['primary-tint', '--dls-color-primary-tint'],
  ['text', '--dls-color-text'],
  ['text-muted', '--dls-color-text-muted'],
  ['surface', '--dls-color-surface'],
  ['border', '--dls-color-border'],
];

const Colors = () => (
  <div style={{ fontFamily: 'Inter, sans-serif', display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, 160px)', gap: 16, padding: 24 }}>
    {colors.map(([name, v]) => (
      <div key={v}>
        <div style={{ height: 80, borderRadius: 12, background: `var(${v})`,
          border: '1px solid #E5E7EB' }} />
        <div style={{ fontWeight: 600, marginTop: 8 }}>{name}</div>
        <code style={{ fontSize: 12 }}>{v}</code>
      </div>
    ))}
  </div>
);

export default { title: 'DLS/Foundations', parameters: { layout: 'fullscreen' } };
export const ColorPalette = { render: () => <Colors /> };
