import { useState } from 'react';
import { Tags, PlusCircle, Pencil, Trash2, Check, X } from 'lucide-react';

export default function CategoriesManager({
  categories,
  loading,
  isSubmitting,
  onCreateCategory,
  onUpdateCategory,
  onDeleteClick,
}) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState('');
  const [editDescription, setEditDescription] = useState('');

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    const ok = await onCreateCategory({ name: name.trim(), description: description.trim() });
    if (ok) {
      setName('');
      setDescription('');
    }
  };

  const startEdit = (cat) => {
    setEditingId(cat._id);
    setEditName(cat.name);
    setEditDescription(cat.description || '');
  };

  const saveEdit = async (id) => {
    if (!editName.trim()) return;
    const ok = await onUpdateCategory(id, {
      name: editName.trim(),
      description: editDescription.trim(),
    });
    if (ok) {
      setEditingId(null);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Add Category Form */}
      <div className="lg:col-span-4">
        <div className="rounded-2xl bg-[#12081f] border border-purple-500/25 p-6">
          <div className="flex items-center gap-2.5 mb-5">
            <PlusCircle className="w-5 h-5 text-purple-400" />
            <h3 className="font-display text-lg font-bold text-white">Add Category</h3>
          </div>

          <form onSubmit={handleCreate} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-1.5">
                Category Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Supplements"
                className="w-full bg-[#0b0514] border border-purple-500/30 focus:border-purple-400 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-1.5">
                Description
              </label>
              <textarea
                rows="3"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Optional category details..."
                className="w-full bg-[#0b0514] border border-purple-500/30 focus:border-purple-400 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 disabled:opacity-60 text-white text-xs font-bold uppercase tracking-wider transition-all shadow-neon-purple"
            >
              {isSubmitting ? 'Adding...' : 'Create Category'}
            </button>
          </form>
        </div>
      </div>

      {/* Categories List */}
      <div className="lg:col-span-8">
        <div className="rounded-2xl bg-[#12081f] border border-purple-500/25 p-6">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2.5">
              <Tags className="w-5 h-5 text-fuchsia-400" />
              <h3 className="font-display text-lg font-bold text-white">
                Product Categories ({categories.length})
              </h3>
            </div>
          </div>

          {loading ? (
            <div className="py-10 text-center text-sm text-gray-400">
              Loading categories...
            </div>
          ) : categories.length === 0 ? (
            <div className="py-10 text-center text-sm text-gray-400">
              No categories found. Create your first category on the left.
            </div>
          ) : (
            <div className="space-y-3">
              {categories.map((cat) => (
                <div
                  key={cat._id}
                  className="p-4 rounded-xl bg-[#0b0514] border border-purple-500/20 hover:border-purple-500/40 transition-colors"
                >
                  {editingId === cat._id ? (
                    <div className="space-y-3">
                      <input
                        type="text"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        className="w-full bg-[#12081f] border border-purple-400 rounded-lg px-3 py-2 text-sm text-white focus:outline-none"
                      />
                      <input
                        type="text"
                        value={editDescription}
                        onChange={(e) => setEditDescription(e.target.value)}
                        placeholder="Description"
                        className="w-full bg-[#12081f] border border-purple-500/30 rounded-lg px-3 py-2 text-xs text-gray-200 focus:outline-none"
                      />
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setEditingId(null)}
                          className="px-3 py-1.5 rounded-lg bg-gray-800 text-gray-300 text-xs font-semibold flex items-center gap-1"
                        >
                          <X className="w-3.5 h-3.5" />
                          Cancel
                        </button>
                        <button
                          type="button"
                          onClick={() => saveEdit(cat._id)}
                          disabled={isSubmitting}
                          className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1"
                        >
                          <Check className="w-3.5 h-3.5" />
                          Save
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between gap-4">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2.5">
                          <span className="font-bold text-white text-sm">{cat.name}</span>
                          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-purple-950 text-purple-300 border border-purple-500/30">
                            {cat.productCount || 0} products
                          </span>
                        </div>
                        {cat.description && (
                          <p className="text-xs text-gray-400 mt-1">{cat.description}</p>
                        )}
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => startEdit(cat)}
                          title="Edit Category"
                          className="p-2 rounded-lg bg-purple-950/70 hover:bg-purple-600 text-purple-300 hover:text-white border border-purple-500/30 transition-colors"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteClick(cat)}
                          title="Delete Category"
                          className="p-2 rounded-lg bg-rose-500/10 hover:bg-rose-600 text-rose-300 hover:text-white border border-rose-500/30 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
