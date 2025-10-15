import React, { useState } from 'react';
import { FaPlus, FaEdit, FaTrash, FaEye, FaEyeSlash } from 'react-icons/fa';
import toast from 'react-hot-toast';
import { overlayAPI } from '../services/api';
import '../styles/OverlayEditor.css';

const OverlayEditor = ({ overlays, setOverlays }) => {
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    type: 'text',
    content: '',
    position: { x: 50, y: 50 },
    visible: true
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      if (editingId) {
        const response = await overlayAPI.update(editingId, formData);
        if (response.success) {
          setOverlays(overlays.map(o => o._id === editingId ? response.data : o));
          toast.success('Overlay updated!');
        }
      } else {
        const response = await overlayAPI.create(formData);
        if (response.success) {
          setOverlays([...overlays, response.data]);
          toast.success('Overlay created!');
        }
      }
      
      resetForm();
    } catch (error) {
      toast.error('Failed to save overlay');
      console.error(error);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this overlay?')) return;
    
    try {
      const response = await overlayAPI.delete(id);
      if (response.success) {
        setOverlays(overlays.filter(o => o._id !== id));
        toast.success('Overlay deleted!');
      }
    } catch (error) {
      toast.error('Failed to delete overlay');
    }
  };

  const toggleVisibility = async (overlay) => {
    try {
      const response = await overlayAPI.update(overlay._id, {
        visible: !overlay.visible
      });
      if (response.success) {
        setOverlays(overlays.map(o => o._id === overlay._id ? response.data : o));
      }
    } catch (error) {
      toast.error('Failed to update visibility');
    }
  };

  const handleEdit = (overlay) => {
    setFormData({
      name: overlay.name,
      type: overlay.type,
      content: overlay.content,
      position: overlay.position,
      visible: overlay.visible
    });
    setEditingId(overlay._id);
    setShowForm(true);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      type: 'text',
      content: '',
      position: { x: 50, y: 50 },
      visible: true
    });
    setEditingId(null);
    setShowForm(false);
  };

  return (
    <div className="overlay-editor">
      <div className="editor-header">
        <h2>🎨 Overlays</h2>
        <button className="btn-primary" onClick={() => setShowForm(!showForm)}>
          <FaPlus /> Add Overlay
        </button>
      </div>

      {showForm && (
        <form className="overlay-form" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Name"
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            required
          />
          
          <select
            value={formData.type}
            onChange={(e) => setFormData({...formData, type: e.target.value})}
          >
            <option value="text">Text</option>
            <option value="image">Image</option>
          </select>
          
          <input
            type="text"
            placeholder={formData.type === 'text' ? 'Text content' : 'Image URL'}
            value={formData.content}
            onChange={(e) => setFormData({...formData, content: e.target.value})}
            required
          />
          
          <div className="position-inputs">
            <input
              type="number"
              placeholder="X"
              value={formData.position.x}
              onChange={(e) => setFormData({
                ...formData,
                position: {...formData.position, x: parseInt(e.target.value)}
              })}
            />
            <input
              type="number"
              placeholder="Y"
              value={formData.position.y}
              onChange={(e) => setFormData({
                ...formData,
                position: {...formData.position, y: parseInt(e.target.value)}
              })}
            />
          </div>
          
          <div className="form-actions">
            <button type="submit" className="btn-success">
              {editingId ? 'Update' : 'Create'}
            </button>
            <button type="button" className="btn-secondary" onClick={resetForm}>
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="overlay-list">
        {overlays.length === 0 ? (
          <p className="empty-state">No overlays yet. Create one!</p>
        ) : (
          overlays.map((overlay) => (
            <div key={overlay._id} className="overlay-item">
              <div className="overlay-info">
                <h3>{overlay.name}</h3>
                <span className="overlay-type">{overlay.type}</span>
                <p>{overlay.content}</p>
              </div>
              
              <div className="overlay-actions">
                <button onClick={() => toggleVisibility(overlay)}>
                  {overlay.visible ? <FaEye /> : <FaEyeSlash />}
                </button>
                <button onClick={() => handleEdit(overlay)}>
                  <FaEdit />
                </button>
                <button onClick={() => handleDelete(overlay._id)}>
                  <FaTrash />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default OverlayEditor;