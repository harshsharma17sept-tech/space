'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  FileText,
  Upload,
  Search,
  Filter,
  Download,
  Trash2,
  Edit2,
  ExternalLink,
  Plus,
  CheckCircle,
  Eye,
  HardDrive,
} from 'lucide-react';
import { useAssureStore } from '@/lib/assure-store';
import { formatDateShort } from '@/lib/date-utils';
import { ProductDocument } from '@/lib/types';

export default function DocumentsPage() {
  const { products, getAllDocuments, deleteDocument, renameDocument, addDocument } =
    useAssureStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<string>('All');
  const [selectedProduct, setSelectedProduct] = useState<string>('All');

  // Modals
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [previewDoc, setPreviewDoc] = useState<any | null>(null);
  const [editingDocId, setEditingDocId] = useState<string | null>(null);
  const [renameValue, setRenameValue] = useState('');

  // Upload Form
  const [targetProductId, setTargetProductId] = useState(products[0]?.id || '');
  const [newDocName, setNewDocName] = useState('');
  const [newDocType, setNewDocType] = useState<ProductDocument['type']>('invoice');

  const allDocuments = getAllDocuments();

  const filteredDocs = useMemo(() => {
    return allDocuments.filter((d) => {
      if (selectedType !== 'All' && d.type !== selectedType) return false;
      if (selectedProduct !== 'All' && d.productId !== selectedProduct) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchName = d.name.toLowerCase().includes(q);
        const matchProduct =
          (d.productBrand && d.productBrand.toLowerCase().includes(q)) ||
          (d.productName && d.productName.toLowerCase().includes(q));
        if (!matchName && !matchProduct) return false;
      }
      return true;
    });
  }, [allDocuments, selectedType, selectedProduct, searchQuery]);

  const handleUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!targetProductId || !newDocName.trim()) return;

    addDocument(targetProductId, {
      name: newDocName.trim(),
      type: newDocType,
      size: 184000,
      notes: 'Added via Document Vault',
    });

    setNewDocName('');
    setIsUploadModalOpen(false);
  };

  const handleStartRename = (id: string, currentName: string) => {
    setEditingDocId(id);
    setRenameValue(currentName);
  };

  const handleSaveRename = (id: string) => {
    if (renameValue.trim()) {
      renameDocument(id, renameValue.trim());
    }
    setEditingDocId(null);
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6 text-[#F5F7FA]">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/[0.08]">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#F5F7FA]">
            Document Vault
          </h1>
          <p className="text-xs sm:text-sm text-[#8E9895] mt-1">
            Secure centralized repository for invoices, receipts, and warranty cards
          </p>
        </div>

        <button
          onClick={() => setIsUploadModalOpen(true)}
          className="flex items-center space-x-1.5 text-xs sm:text-sm font-extrabold bg-[#D4F82A] hover:bg-[#CCFF00] text-[#080A09] px-4 py-2.5 rounded-xl shadow-[0_4px_20px_0_rgba(212,248,42,0.25)] transition-all self-start sm:self-auto"
        >
          <Upload className="w-4 h-4 stroke-[3]" />
          <span>Upload Document</span>
        </button>
      </div>

      {/* Search & Filter Controls */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#8E9895] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search documents by name or product..."
            className="w-full bg-[#18201C] border border-white/10 text-[#F5F7FA] placeholder-[#545E5B] text-xs rounded-lg pl-9 pr-4 py-2.5 focus:outline-none focus:border-[#D4F82A] transition-colors"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Category Filter */}
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="bg-[#18201C] border border-white/10 text-[#BAC2CC] text-xs rounded-lg px-3 py-2 focus:outline-none focus:border-[#D4F82A] cursor-pointer"
          >
            <option value="All" className="bg-[#121614] text-[#F5F7FA]">All Document Types</option>
            <option value="invoice" className="bg-[#121614] text-[#F5F7FA]">Purchase Invoices</option>
            <option value="warranty_card" className="bg-[#121614] text-[#F5F7FA]">Warranty Cards</option>
            <option value="manual" className="bg-[#121614] text-[#F5F7FA]">User Manuals</option>
            <option value="receipt" className="bg-[#121614] text-[#F5F7FA]">Service Receipts</option>
            <option value="claim_doc" className="bg-[#121614] text-[#F5F7FA]">Claim Documents</option>
            <option value="other" className="bg-[#121614] text-[#F5F7FA]">Other</option>
          </select>

          {/* Product Filter */}
          <select
            value={selectedProduct}
            onChange={(e) => setSelectedProduct(e.target.value)}
            className="bg-[#18201C] border border-white/10 text-[#BAC2CC] text-xs rounded-lg px-3 py-2 focus:outline-none focus:border-[#D4F82A] cursor-pointer"
          >
            <option value="All" className="bg-[#121614] text-[#F5F7FA]">All Linked Products</option>
            {products.map((p) => (
              <option key={p.id} value={p.id} className="bg-[#121614] text-[#F5F7FA]">
                {p.brand} {p.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Documents Grid / Table */}
      {filteredDocs.length === 0 ? (
        <div className="p-12 text-center rounded-2xl bg-[#111513] border border-dashed border-white/10 space-y-4">
          <FileText className="w-10 h-10 text-[#8E9895] mx-auto" />
          <h3 className="text-base font-bold text-[#F5F7FA]">No documents found</h3>
          <p className="text-xs text-[#8E9895] max-w-sm mx-auto">
            {allDocuments.length === 0
              ? 'Your document vault is empty. Upload invoices and warranty certificates to link them to your products.'
              : 'No documents match your selected filters.'}
          </p>
          <button
            onClick={() => setIsUploadModalOpen(true)}
            className="px-4 py-2 bg-[#D4F82A] text-[#080A09] font-extrabold text-xs rounded-lg hover:bg-[#CCFF00] inline-flex items-center space-x-1.5 shadow-[0_4px_20px_0_rgba(212,248,42,0.25)]"
          >
            <Plus className="w-4 h-4 stroke-[3]" />
            <span>Upload Document</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredDocs.map((doc) => (
            <div
              key={doc.id}
              className="p-5 rounded-2xl bg-[#111513] border border-white/[0.08] hover:border-[#D4F82A]/40 transition-all flex flex-col justify-between space-y-3 group"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <span className="text-[10px] font-mono text-[#D4F82A] uppercase bg-[#D4F82A]/10 px-2 py-0.5 rounded border border-[#D4F82A]/30">
                    {doc.type.replace('_', ' ')}
                  </span>
                  <span className="text-[11px] font-mono text-[#545E5B]">
                    {(doc.size / 1024).toFixed(0)} KB
                  </span>
                </div>

                {editingDocId === doc.id ? (
                  <div className="mt-2 flex items-center space-x-1">
                    <input
                      type="text"
                      value={renameValue}
                      onChange={(e) => setRenameValue(e.target.value)}
                      className="bg-[#18201C] border border-[#D4F82A] rounded px-2 py-1 text-xs text-[#F5F7FA] w-full focus:outline-none"
                      autoFocus
                    />
                    <button
                      onClick={() => handleSaveRename(doc.id)}
                      className="text-xs text-[#D4F82A] font-bold p-1"
                    >
                      Save
                    </button>
                  </div>
                ) : (
                  <h3 className="text-sm font-bold text-[#F5F7FA] group-hover:text-[#D4F82A] transition-colors mt-2 truncate">
                    {doc.name}
                  </h3>
                )}

                <div className="text-xs text-[#8E9895] mt-1 truncate">
                  Linked to:{' '}
                  <Link
                    href={`/products/${doc.productId}`}
                    className="text-[#BAC2CC] hover:text-[#D4F82A] underline font-medium"
                  >
                    {doc.productBrand} {doc.productName}
                  </Link>
                </div>
              </div>

              <div className="pt-3 border-t border-white/[0.08] flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5 text-[11px] font-mono">
                  <span className="text-[#545E5B]">{formatDateShort(doc.uploadDate.split('T')[0])}</span>
                  <span className="text-[#D4F82A]/90 font-medium">· Vault stored</span>
                </div>

                <div className="flex items-center space-x-1">
                  <button
                    onClick={() => setPreviewDoc(doc)}
                    className="p-1.5 text-[#8E9895] hover:text-[#F5F7FA] hover:bg-[#18201C] rounded transition-colors"
                    title="View Document"
                  >
                    <Eye className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleStartRename(doc.id, doc.name)}
                    className="p-1.5 text-[#8E9895] hover:text-[#F5F7FA] hover:bg-[#18201C] rounded transition-colors"
                    title="Rename"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => {
                      const blob = new Blob([`AssureOne Document Record: ${doc.name}`], {
                        type: 'text/plain',
                      });
                      const url = URL.createObjectURL(blob);
                      const a = document.createElement('a');
                      a.href = url;
                      a.download = doc.name;
                      a.click();
                    }}
                    className="p-1.5 text-[#8E9895] hover:text-[#F5F7FA] hover:bg-[#18201C] rounded transition-colors"
                    title="Download"
                  >
                    <Download className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => deleteDocument(doc.id)}
                    className="p-1.5 text-rose-400/80 hover:text-rose-300 hover:bg-rose-950/40 rounded transition-colors"
                    title="Delete"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal: Upload Document */}
      {isUploadModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <form
            onSubmit={handleUploadSubmit}
            className="w-full max-w-md bg-[#111513] border border-white/10 rounded-2xl p-6 space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between pb-2 border-b border-white/[0.08]">
              <div className="flex items-center space-x-2 text-[#F5F7FA] font-bold text-sm">
                <Upload className="w-4 h-4 text-[#D4F82A]" />
                <span>Upload New Document</span>
              </div>
              <button
                type="button"
                onClick={() => setIsUploadModalOpen(false)}
                className="text-[#8E9895] hover:text-[#F5F7FA]"
              >
                ✕
              </button>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#BAC2CC] mb-1">
                Link to Product *
              </label>
              <select
                value={targetProductId}
                onChange={(e) => setTargetProductId(e.target.value)}
                className="w-full bg-[#18201C] border border-white/10 text-[#F5F7FA] rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#D4F82A]"
              >
                {products.map((p) => (
                  <option key={p.id} value={p.id} className="bg-[#121614] text-[#F5F7FA]">
                    {p.brand} {p.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#BAC2CC] mb-1">
                Document File Name *
              </label>
              <input
                type="text"
                required
                value={newDocName}
                onChange={(e) => setNewDocName(e.target.value)}
                placeholder="e.g. Sales_Receipt_BestBuy.pdf"
                className="w-full bg-[#18201C] border border-white/10 text-[#F5F7FA] rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#D4F82A]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#BAC2CC] mb-1">Category Type</label>
              <select
                value={newDocType}
                onChange={(e: any) => setNewDocType(e.target.value)}
                className="w-full bg-[#18201C] border border-white/10 text-[#F5F7FA] rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#D4F82A]"
              >
                <option value="invoice" className="bg-[#121614] text-[#F5F7FA]">Purchase Invoice</option>
                <option value="warranty_card" className="bg-[#121614] text-[#F5F7FA]">Warranty Card</option>
                <option value="manual" className="bg-[#121614] text-[#F5F7FA]">User Manual</option>
                <option value="receipt" className="bg-[#121614] text-[#F5F7FA]">Service Diagnostic Receipt</option>
                <option value="claim_doc" className="bg-[#121614] text-[#F5F7FA]">Claim Document</option>
                <option value="other" className="bg-[#121614] text-[#F5F7FA]">Other Document</option>
              </select>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-white/[0.08]">
              <button
                type="button"
                onClick={() => setIsUploadModalOpen(false)}
                className="px-4 py-2 bg-[#18201C] text-[#8E9895] hover:text-[#F5F7FA] text-xs font-semibold rounded-lg hover:bg-[#222E26] border border-white/10"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-[#D4F82A] text-[#080A09] font-extrabold text-xs rounded-lg hover:bg-[#CCFF00]"
              >
                Save to Vault
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Modal: Document Preview */}
      {previewDoc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="w-full max-w-lg bg-[#111513] border border-white/10 rounded-2xl p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between pb-2 border-b border-white/[0.08]">
              <div className="flex items-center space-x-2 text-[#F5F7FA] font-bold text-sm truncate">
                <FileText className="w-4 h-4 text-[#D4F82A] shrink-0" />
                <span className="truncate">{previewDoc.name}</span>
              </div>
              <button onClick={() => setPreviewDoc(null)} className="text-[#8E9895] hover:text-[#F5F7FA]">
                ✕
              </button>
            </div>

            <div className="p-8 rounded-xl bg-[#18201C] border border-white/10 flex flex-col items-center justify-center space-y-3">
              <div className="w-16 h-16 rounded-xl bg-[#111513] border border-white/10 flex items-center justify-center text-[#D4F82A]">
                <FileText className="w-8 h-8" />
              </div>
              <div className="text-center">
                <div className="text-xs font-semibold text-[#F5F7FA]">{previewDoc.name}</div>
                <div className="text-[11px] text-[#8E9895] mt-0.5">
                  Linked to {previewDoc.productBrand} {previewDoc.productName}
                </div>
                <div className="text-[10px] text-[#545E5B] font-mono mt-0.5">
                  Type: {previewDoc.type.replace('_', ' ')} · Size: {(previewDoc.size / 1024).toFixed(0)} KB
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-white/[0.08]">
              <button
                onClick={() => setPreviewDoc(null)}
                className="px-4 py-2 bg-[#18201C] text-[#8E9895] hover:text-[#F5F7FA] text-xs font-semibold rounded-lg hover:bg-[#222E26] border border-white/10"
              >
                Close
              </button>
              <button
                onClick={() => {
                  const blob = new Blob([`AssureOne Document Record: ${previewDoc.name}`], {
                    type: 'text/plain',
                  });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = previewDoc.name;
                  a.click();
                }}
                className="px-4 py-2 bg-[#D4F82A] text-[#080A09] font-extrabold text-xs rounded-lg hover:bg-[#CCFF00] flex items-center space-x-1"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
