import "../index.css";
function InputField({
    label,
    type = "text",
    placeholder,
    value,
    onChange,
    error
}) {
    return (
        <div className="mb-3">

            <label className="block text-sm font-medium mb-2">
                {label}
            </label>

            <input
                type={type}
                placeholder={placeholder}
                className="w-full border border-slate-300 rounded-lg px-4 py-3 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary transition-colors duration-200"
                value={value}
                onChange={onChange}
            />

            {error && (
                <p className="text-sm text-red-500 mt-1">
                    {error}
                </p>
            )}

        </div>
    );
}

export default InputField;
