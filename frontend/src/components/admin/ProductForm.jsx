import { useState, useEffect } from 'react';
import { Upload, Package, ArrowLeft, CheckCircle2, AlertCircle } from 'lucide-react';

export default function ProductForm({
  categories,
  editingProduct,
  isSubmitting,
  onSubmit,
  onCancel,
}) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [price, setPrice] = useState('');
  const [quantity, setQuantity] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');

  useEffect(() => {
    if (editingProduct) {
      setName(editingProduct.name || '');
      setDescription(editingProduct.description || '');
      setCategory(editingProduct.category?._id || editingProduct.category || '');
      setPrice(String(editingProduct.price ?? ''));
      setQuantity(String(editingProduct.quantity ?? ''));
      setImagePreview(editingProduct.image || '');
      setImageFile(null);
    } else {
      setName('');
      setDescription('');
      setCategory(categories[0]?._id || '');
      setPrice('');
      setQuantity('');
      setImagePreview('');
      setImageFile(null);
    }
  }, [editingProduct, categories]);

  const parsedQty = Number(quantity);
  const autoStatus = !Number.isNaN(parsedQty) && parsedQty > 0 ? 'Available' : 'Out of Stock';

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageFile(file);
    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(String(reader.result || ''));
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('name', name.trim());
    formData.append('description', description.trim());
    formData.append('category', category);
    formData.append('price', price);
    formData.append('quantity', quantity);
    if (imageFile) {
      formData.append('image', imageFile);
    } else if (imagePreview && editingProduct?.image === imagePreview) {
      formData.append('imageUrl', imagePreview);
    }
    onSubmit(formData);
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="rounded-2xl bg-[#12081f] border border-purple-500/25 p-6 sm:p-8 shadow-2xl">
        <div className="flex items-center justify-between gap-4 pb-5 mb-6 border-b border-purple-500/20">
          <div>
            <h2 className="font-display text-2xl font-black text-white">
              {editingProduct ? 'Update Product' : 'Add New Product'}
            </h2>
            <p className="text-xs text-gray-400 mt-1">
              Product status updates automatically based on stock quantity.
            </p>
          </div>
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-purple-950/60 hover:bg-purple-900/60 border border-purple-500/30 text-xs font-semibold text-gray-200 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Image Upload & Preview */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-2">
              Product Image
            </label>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <div className="w-24 h-24 rounded-2xl bg-[#0b0514] border border-purple-500/30 flex items-center justify-center overflow-hidden shrink-0">
                {imagePreview ? (
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <Package className="w-8 h-8 text-purple-400/60" />
                )}
              </div>

              <label className="flex-1 w-full cursor-pointer rounded-2xl border border-dashed border-purple-500/40 hover:border-purple-400 bg-[#0b0514] p-4 flex items-center gap-3 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-purple-600/20 text-purple-300 flex items-center justify-center shrink-0">
                  <Upload className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-white truncate">
                    {imageFile ? imageFile.name : 'Click to upload product image'}
                  </div>
                  <div className="text-xs text-gray-400">
                    PNG, JPG, WEBP or GIF up to 5MB
                  </div>
                </div>
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp,image/gif"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-1.5">
                Product Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Dream Whey Isolate"
                className="w-full bg-[#0b0514] border border-purple-500/30 focus:border-purple-400 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-1.5">
                Product Category
              </label>
              <select
                required
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-[#0b0514] border border-purple-500/30 focus:border-purple-400 rounded-xl px-4 py-3 text-sm text-white focus:outline-none"
              >
                {categories.length === 0 ? (
                  <option value="">No categories available</option>
                ) : (
                  categories.map((cat) => (
                    <option key={cat._id} value={cat._id}>
                      {cat.name}
                    </option>
                  ))
                )}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-1.5">
                Product Price ($)
              </label>
              <input
                type="number"
                step="0.01"
                min="0"
                required
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="49.99"
                className="w-full bg-[#0b0514] border border-purple-500/30 focus:border-purple-400 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-1.5">
                Product Quantity
              </label>
              <input
                type="number"
                min="0"
                required
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                placeholder="20"
                className="w-full bg-[#0b0514] border border-purple-500/30 focus:border-purple-400 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-1.5">
                Product Status (Auto)
              </label>
              <div
                className={`h-[46px] rounded-xl px-4 border flex items-center gap-2 text-xs font-bold uppercase tracking-wider ${
                  autoStatus === 'Available'
                    ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                    : 'bg-rose-500/15 border-rose-500/40 text-rose-300'
                }`}
              >
                {autoStatus === 'Available' ? (
                  <CheckCircle2 className="w-4 h-4" />
                ) : (
                  <AlertCircle className="w-4 h-4" />
                )}
                <span>{autoStatus}</span>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-gray-300 mb-1.5">
              Product Description
            </label>
            <textarea
              rows="4"
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe ingredients, material, or performance benefits..."
              className="w-full bg-[#0b0514] border border-purple-500/30 focus:border-purple-400 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting || categories.length === 0}
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 disabled:opacity-60 text-white font-bold text-xs uppercase tracking-wider transition-all shadow-neon-purple"
          >
            {isSubmitting
              ? 'Saving Product...'
              : editingProduct
              ? 'Update Product'
              : 'Create Product'}
          </button>
        </form>
      </div>
    </div>
  );
}
