function ListCategory({category, setCategory}) {
  const categorias = ['Trabajo', 'Personal', 'Estudio']
  return(
    <select
      value={category}
      onChange={(e) => setCategory(e.target.value)}
    >
      <option value="">Todas</option>

      {categorias.map((cat, index) => (
        <option key={index} value={cat}>
          {cat}
        </option>
      ))}
    </select>
  )
}

export default ListCategory