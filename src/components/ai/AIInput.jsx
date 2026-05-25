import { Send } from "lucide-react";

const AIInput = ({
  value,
  onChange,
  onSend,
}) => {
  return (
    <div
      className="
        flex
        items-center
        gap-3
        bg-white
        dark:bg-gray-800
        border
        border-gray-200
        dark:border-gray-700
        rounded-2xl
        p-3
      "
    >
      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder="Ask AI something..."
        className="
          flex-1
          bg-transparent
          outline-none
          text-gray-800
          dark:text-white
        "
      />

      <button
        onClick={onSend}
        className="
          w-11
          h-11
          rounded-xl
          bg-blue-600
          text-white
          flex
          items-center
          justify-center
          hover:bg-blue-700
          transition-all
        "
      >
        <Send size={18} />
      </button>
    </div>
  );
};

export default AIInput;