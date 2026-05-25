const ChatBubble = ({
  role,
  content,
}) => {
  const isUser =
    role === "user";

  return (
    <div
      className={`
        flex
        ${
          isUser
            ? "justify-end"
            : "justify-start"
        }
      `}
    >
      <div
        className={`
          max-w-[80%]
          px-5
          py-3
          rounded-2xl
          text-sm
          leading-relaxed
          shadow-sm

          ${
            isUser
              ? `
                bg-blue-600
                text-white
              `
              : `
                bg-white
                dark:bg-gray-800
                text-gray-800
                dark:text-white
                border
                border-gray-200
                dark:border-gray-700
              `
          }
        `}
      >
        {content}
      </div>
    </div>
  );
};

export default ChatBubble;