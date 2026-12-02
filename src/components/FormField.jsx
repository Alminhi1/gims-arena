import { useId, useState } from 'react';
import { Form } from 'react-bootstrap';
import { UploadCloud, X } from 'lucide-react';

/**
 * FormField — Re-themed Bootstrap 5 form controls for Dark Red Arena.
 * Exports: TextInput, SelectInput, FileUpload (with live preview), Checkbox.
 *
 * Common Props:
 * - label: string — accessible field label
 * - error: string — optional validation error text
 * - hint: string — optional muted helper text
 * - required: boolean — shows red asterisk
 */

export function TextInput({
  label,
  error = '',
  hint = '',
  required = false,
  className = '',
  ...inputProps
}) {
  const id = useId();

  return (
    <Form.Group controlId={id} className={`mb-3 ${className}`.trim()}>
      {label && (
        <Form.Label className="arena-field-label">
          <span>
            {label} {required && <span className="text-accent">*</span>}
          </span>
        </Form.Label>
      )}
      <Form.Control
        className={`arena-control ${error ? 'arena-control--error' : ''}`}
        aria-invalid={Boolean(error) || undefined}
        required={required}
        {...inputProps}
      />
      {error && (
        <div className="font-mono mt-1 text-accent" style={{ fontSize: '0.75rem' }}>
          {error}
        </div>
      )}
      {!error && hint && (
        <div className="text-muted-arena mt-1" style={{ fontSize: '0.82rem' }}>
          {hint}
        </div>
      )}
    </Form.Group>
  );
}

export function SelectInput({
  label,
  options = [],
  error = '',
  hint = '',
  required = false,
  className = '',
  ...selectProps
}) {
  const id = useId();

  return (
    <Form.Group controlId={id} className={`mb-3 ${className}`.trim()}>
      {label && (
        <Form.Label className="arena-field-label">
          <span>
            {label} {required && <span className="text-accent">*</span>}
          </span>
        </Form.Label>
      )}
      <Form.Select
        className={`arena-control ${error ? 'arena-control--error' : ''}`}
        aria-invalid={Boolean(error) || undefined}
        required={required}
        {...selectProps}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value} style={{ background: '#101018', color: '#F4F4F7' }}>
            {opt.label}
          </option>
        ))}
      </Form.Select>
      {error && (
        <div className="font-mono mt-1 text-accent" style={{ fontSize: '0.75rem' }}>
          {error}
        </div>
      )}
      {!error && hint && (
        <div className="text-muted-arena mt-1" style={{ fontSize: '0.82rem' }}>
          {hint}
        </div>
      )}
    </Form.Group>
  );
}

/**
 * FileUpload — File picker with instant thumbnail preview (ideal for payment proof screenshots).
 *
 * Props:
 * - label: string
 * - accept: string (default: 'image/*')
 * - onFileChange: function(file | null)
 * - hint: string
 */
export function FileUpload({
  label = 'Upload Payment Proof',
  accept = 'image/*',
  hint = 'PNG or JPG screenshot (max 5 MB)',
  prompt = 'Click to choose screenshot',
  onFileChange,
  required = false,
}) {
  const id = useId();
  const [previewUrl, setPreviewUrl] = useState('');
  const [fileName, setFileName] = useState('');

  const handleSelect = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFileName(file.name);
    if (file.type.startsWith('image/')) {
      setPreviewUrl(URL.createObjectURL(file));
    } else {
      setPreviewUrl('');
    }
    onFileChange?.(file);
  };

  const clearFile = () => {
    setFileName('');
    setPreviewUrl('');
    onFileChange?.(null);
  };

  return (
    <div className="mb-3">
      <label htmlFor={id} className="arena-field-label">
        <span>
          {label} {required && <span className="text-accent">*</span>}
        </span>
      </label>

      {!fileName ? (
        <label htmlFor={id} className="arena-dropzone d-block w-100">
          <UploadCloud size={24} className="text-accent mb-2" />
          <div className="font-display fw-semibold" style={{ fontSize: '0.95rem' }}>
            {prompt}
          </div>
          <div className="font-mono text-muted-arena mt-1" style={{ fontSize: '0.74rem' }}>
            {hint}
          </div>
          <input
            id={id}
            type="file"
            accept={accept}
            onChange={handleSelect}
            className="visually-hidden"
          />
        </label>
      ) : (
        <div className="arena-surface p-3 d-flex align-items-center justify-content-between gap-3">
          <div className="d-flex align-items-center gap-3 overflow-hidden">
            {previewUrl && (
              <img
                src={previewUrl}
                alt="Selected upload preview"
                style={{
                  width: '56px',
                  height: '56px',
                  objectFit: 'cover',
                  border: '1px solid var(--border)',
                }}
              />
            )}
            <div className="text-truncate">
              <div className="font-mono text-truncate" style={{ fontSize: '0.82rem' }}>
                {fileName}
              </div>
              <div className="font-mono text-success-arena" style={{ fontSize: '0.72rem' }}>
                Ready for preview
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={clearFile}
            className="arena-btn arena-btn--ghost arena-btn--sm p-1"
            aria-label="Remove selected file"
          >
            <X size={16} />
          </button>
        </div>
      )}
    </div>
  );
}

export function Checkbox({ label, checked, onChange, name, className = '' }) {
  const id = useId();
  return (
    <label
      htmlFor={id}
      className={`d-inline-flex align-items-start gap-2 ${className}`.trim()}
      style={{ cursor: 'pointer' }}
    >
      <input
        id={id}
        name={name}
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="arena-checkbox-input mt-1"
      />
      <span style={{ fontSize: '0.94rem', color: 'var(--text)' }}>{label}</span>
    </label>
  );
}
