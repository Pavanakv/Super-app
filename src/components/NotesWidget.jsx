import { useEffect, useState } from "react";
import { useStore } from "../store/useStore";

const NotesWidget = () => {
  const notes = useStore((state) => state.notes);
  const setNotes = useStore((state) => state.setNotes);

  const [text, setText] = useState(notes || "");

  useEffect(() => {
    setText(notes || "");
  }, [notes]);

  const handleChange = (e) => {
    const value = e.target.value;
    setText(value);
    setNotes(value);
  };

  return (
    <div className="h-[470px] rounded-3xl overflow-hidden shadow-lg">

      {/* Header */}

      <div className="bg-[#F4C430] px-6 py-4">

        <h2 className="text-3xl font-bold text-black">
          All Notes
        </h2>

      </div>

      {/* Body */}

      <div className="bg-[#F8D44D] h-full p-6">

        <textarea
          value={text}
          onChange={handleChange}
          placeholder="Write your notes here..."
          className="
            w-full
            h-[300px]
            bg-transparent
            resize-none
            outline-none
            text-black
            text-lg
            leading-8
            placeholder:text-black/50
          "
        />

        <div className="flex justify-between items-center mt-4">

          <p className="text-sm text-black/60">
            Auto Saved
          </p>

          <button
            onClick={() => {
              setText("");
              setNotes("");
            }}
            className="
              rounded-lg
              bg-red-500
              px-4
              py-2
              text-white
              hover:bg-red-600
              transition
            "
          >
            Clear
          </button>

        </div>

      </div>

    </div>
  );
};

export default NotesWidget;