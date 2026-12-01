export default function DirectionChooser() {
  return (
    <main className="direction-chooser">
      <h1>你想了解哪一部分的我？</h1>
      <div className="direction-actions">
        <a className="button button-primary" href="/hardware">硬件产品方向</a>
        <a className="button button-primary" href="/software">软件产品方向</a>
      </div>
    </main>
  );
}
