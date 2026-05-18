import { useMemo, useState } from 'react'

const initialProducts = [
  { id: 1, name: 'Organic Coffee', price: 12.5, quantity: 8 },
  { id: 2, name: 'Handcrafted Soap', price: 6.99, quantity: 3 },
  { id: 3, name: 'Notebook Set', price: 9.5, quantity: 14 },
]

function App() {
  const [products, setProducts] = useState(initialProducts)
  const [form, setForm] = useState({ name: '', price: '', quantity: '' })
  const [editId, setEditId] = useState(null)
  const [editForm, setEditForm] = useState({ name: '', price: '', quantity: '' })

  const lowStockCount = useMemo(
    () => products.filter((product) => product.quantity < 5).length,
    [products],
  )

  const handleFormChange = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }))
  }

  const handleEditChange = (field) => (event) => {
    setEditForm((current) => ({ ...current, [field]: event.target.value }))
  }

  const resetForm = () => {
    setForm({ name: '', price: '', quantity: '' })
  }

  const handleAddProduct = (event) => {
    event.preventDefault()
    const name = form.name.trim()
    const price = Number(form.price)
    const quantity = Number(form.quantity)

    if (!name || price <= 0 || quantity < 0) {
      return
    }

    setProducts((current) => [
      ...current,
      {
        id: Date.now(),
        name,
        price: Number(price.toFixed(2)),
        quantity,
      },
    ])

    resetForm()
  }

  const startEditing = (product) => {
    setEditId(product.id)
    setEditForm({
      name: product.name,
      price: product.price.toString(),
      quantity: product.quantity.toString(),
    })
  }

  const cancelEditing = () => {
    setEditId(null)
    setEditForm({ name: '', price: '', quantity: '' })
  }

  const saveEdit = (event) => {
    event.preventDefault()
    const name = editForm.name.trim()
    const price = Number(editForm.price)
    const quantity = Number(editForm.quantity)

    if (!name || price <= 0 || quantity < 0) {
      return
    }

    setProducts((current) =>
      current.map((product) =>
        product.id === editId
          ? { ...product, name, price: Number(price.toFixed(2)), quantity }
          : product,
      ),
    )
    cancelEditing()
  }

  const deleteProduct = (id) => {
    setProducts((current) => current.filter((product) => product.id !== id))
    if (editId === id) {
      cancelEditing()
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col gap-8 px-4 py-8 sm:px-6 lg:px-8">
        <header className="rounded-3xl border border-white/10 bg-slate-900/80 p-8 shadow-2xl shadow-slate-950/40 backdrop-blur-xl">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="inline-flex rounded-full bg-amber-500/10 px-3 py-1 text-sm font-semibold uppercase tracking-[0.24em] text-amber-300">
                Inventory dashboard
              </p>
              <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                Shop product tracker
              </h1>
              <p className="mt-4 max-w-2xl text-slate-400 sm:text-lg">
                Add products, update details, and keep low-stock items visible in a bright, modern grid.
              </p>
            </div>
            <div className="grid gap-4 text-right sm:auto-cols-min sm:grid-flow-col sm:grid">
              <div className="rounded-3xl bg-slate-950/70 px-5 py-4 ring-1 ring-white/10">
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Total products</p>
                <p className="mt-2 text-3xl font-semibold text-white">{products.length}</p>
              </div>
              <div className="rounded-3xl bg-slate-950/70 px-5 py-4 ring-1 ring-white/10">
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Low stock</p>
                <p className="mt-2 text-3xl font-semibold text-amber-300">{lowStockCount}</p>
              </div>
            </div>
          </div>
        </header>

        <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6 rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-xl shadow-slate-950/20 backdrop-blur-xl">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="text-2xl font-semibold text-white">Add new product</h2>
                <p className="mt-2 text-slate-400">Enter name, price, and quantity to keep the shop stocked.</p>
              </div>
              <div className="rounded-2xl bg-slate-950/70 px-4 py-2 text-sm text-slate-300 ring-1 ring-white/10">
                Comfortable form with instant results
              </div>
            </div>

            <form onSubmit={handleAddProduct} className="grid gap-4 sm:grid-cols-3">
              <label className="space-y-2">
                <span className="text-sm font-medium text-slate-300">Product</span>
                <input
                  value={form.name}
                  onChange={handleFormChange('name')}
                  placeholder="Name"
                  className="w-full rounded-3xl border border-slate-700 bg-slate-950/90 px-4 py-3 text-white outline-none transition focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20"
                />
              </label>
              <label className="space-y-2">
                <span className="text-sm font-medium text-slate-300">Price</span>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={form.price}
                  onChange={handleFormChange('price')}
                  placeholder="12.99"
                  className="w-full rounded-3xl border border-slate-700 bg-slate-950/90 px-4 py-3 text-white outline-none transition focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20"
                />
              </label>
              <label className="space-y-2">
                <span className="text-sm font-medium text-slate-300">Quantity</span>
                <input
                  type="number"
                  min="0"
                  value={form.quantity}
                  onChange={handleFormChange('quantity')}
                  placeholder="5"
                  className="w-full rounded-3xl border border-slate-700 bg-slate-950/90 px-4 py-3 text-white outline-none transition focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20"
                />
              </label>

              <button
                type="submit"
                className="sm:col-span-3 inline-flex items-center justify-center rounded-3xl bg-gradient-to-r from-amber-400 to-orange-500 px-6 py-3 text-base font-semibold text-slate-950 transition hover:brightness-110"
              >
                Add Product
              </button>
            </form>
          </div>

          <section className="space-y-6 rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-xl shadow-slate-950/20 backdrop-blur-xl">
            <div>
              <h2 className="text-2xl font-semibold text-white">Quick actions</h2>
              <p className="mt-2 text-slate-400">Edit or delete any item by opening it in the details panel.</p>
            </div>

            <div className="rounded-3xl bg-slate-950/90 p-5 ring-1 ring-white/10">
              <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Stock signal</p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-3xl bg-red-500/10 p-4 text-sm text-red-100">
                  <p className="font-semibold text-red-200">Critical low stock</p>
                  <p className="mt-1 text-slate-300">Quantity below 3 should be reordered immediately.</p>
                </div>
                <div className="rounded-3xl bg-orange-500/10 p-4 text-sm text-orange-100">
                  <p className="font-semibold text-orange-200">Low stock</p>
                  <p className="mt-1 text-slate-300">Quantity 3–4 needs attention soon.</p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl bg-slate-950/90 p-5 ring-1 ring-white/10">
              <h3 className="text-lg font-semibold text-white">Selected product</h3>
              {editId ? (
                <form onSubmit={saveEdit} className="mt-5 space-y-4">
                  <label className="space-y-2 text-sm text-slate-300">
                    <span>Product name</span>
                    <input
                      value={editForm.name}
                      onChange={handleEditChange('name')}
                      className="w-full rounded-3xl border border-slate-700 bg-slate-950/90 px-4 py-3 text-white outline-none transition focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20"
                    />
                  </label>
                  <label className="space-y-2 text-sm text-slate-300">
                    <span>Price</span>
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={editForm.price}
                      onChange={handleEditChange('price')}
                      className="w-full rounded-3xl border border-slate-700 bg-slate-950/90 px-4 py-3 text-white outline-none transition focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20"
                    />
                  </label>
                  <label className="space-y-2 text-sm text-slate-300">
                    <span>Quantity</span>
                    <input
                      type="number"
                      min="0"
                      value={editForm.quantity}
                      onChange={handleEditChange('quantity')}
                      className="w-full rounded-3xl border border-slate-700 bg-slate-950/90 px-4 py-3 text-white outline-none transition focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20"
                    />
                  </label>
                  <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
                    <button
                      type="button"
                      onClick={cancelEditing}
                      className="rounded-3xl border border-slate-700 bg-slate-950/80 px-5 py-3 text-sm text-slate-300 transition hover:border-slate-500"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="rounded-3xl bg-amber-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:brightness-110"
                    >
                      Save changes
                    </button>
                  </div>
                </form>
              ) : (
                <div className="mt-5 rounded-3xl border border-dashed border-slate-700/80 p-5 text-slate-400">
                  <p className="font-medium text-slate-200">No product selected</p>
                  <p className="mt-2 text-sm text-slate-400">Choose a product card to instantly edit its details.</p>
                </div>
              )}
            </div>
          </section>
        </section>

        <section className="rounded-3xl border border-white/10 bg-slate-900/80 p-6 shadow-xl shadow-slate-950/20 backdrop-blur-xl">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-white">Product catalogue</h2>
              <p className="mt-2 text-slate-400">A clean grid view with stock warnings and fast actions.</p>
            </div>
            <div className="rounded-full bg-slate-950/70 px-4 py-2 text-sm text-slate-300 ring-1 ring-white/10">
              {products.length} items currently tracked
            </div>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {products.map((product) => {
              const isCritical = product.quantity < 3
              const isLow = product.quantity < 5
              return (
                <article
                  key={product.id}
                  className={`rounded-[32px] border p-6 shadow-xl transition duration-300 ${
                    isCritical
                      ? 'border-red-500/20 bg-red-500/10 shadow-red-500/10'
                      : isLow
                      ? 'border-orange-500/20 bg-orange-500/10 shadow-orange-500/10'
                      : 'border-slate-700/60 bg-slate-950/80 shadow-slate-950/20'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm uppercase tracking-[0.3em] text-slate-400">{isCritical ? 'Critical' : isLow ? 'Low stock' : 'In stock'}</p>
                      <h3 className="mt-3 text-2xl font-semibold text-white">{product.name}</h3>
                    </div>
                    <span className="rounded-3xl bg-slate-950/90 px-4 py-2 text-sm font-medium text-slate-200 ring-1 ring-white/10">
                      ${product.price.toFixed(2)}
                    </span>
                  </div>

                  <p className="mt-4 text-slate-400">Quantity: <span className="font-semibold text-white">{product.quantity}</span></p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => startEditing(product)}
                      className="rounded-3xl border border-amber-400/30 bg-amber-400/10 px-4 py-2 text-sm font-medium text-amber-200 transition hover:bg-amber-400/20"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteProduct(product.id)}
                      className="rounded-3xl border border-red-500/30 bg-red-500/10 px-4 py-2 text-sm font-medium text-red-200 transition hover:bg-red-500/20"
                    >
                      Delete
                    </button>
                  </div>
                </article>
              )
            })}
          </div>
        </section>
      </div>
    </main>
  )
}

export default App
