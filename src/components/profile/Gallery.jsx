export default function Gallery({ items = [] }){
  return (
    <div className="gallery-grid">
      {items.map((it, idx) => (
        <figure key={idx} className="m-0">
          <img src={it.thumb} alt={it.title} />
          <figcaption className="small mt-2">{it.title}</figcaption>
        </figure>
      ))}
    </div>
  )
}
