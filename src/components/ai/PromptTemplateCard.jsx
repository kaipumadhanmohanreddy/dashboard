const PromptTemplateCard = ({
  title,
  prompt,
  onUse,
}) => {
  return (
    <button
      onClick={() => onUse(prompt)}
      className="
        text-left
        p-5
        rounded-2xl
        bg-white
        dark:bg-gray-800
        border
        border-gray-200
        dark:border-gray-700
        hover:shadow-md
        transition-all
      "
    >
      <h3
        className="
          font-semibold
          text-gray-800
          dark:text-white
        "
      >
        {title}
      </h3>

      <p
        className="
          text-sm
          text-gray-500
          dark:text-gray-400
          mt-2
        "
      >
        {prompt}
      </p>
    </button>
  );
};

export default PromptTemplateCard;