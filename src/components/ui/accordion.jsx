import React, { useState } from "react";

const Accordion = ({ titulo, children }) => {
    const [open, setOpen] = useState(false);

    return (
        <div className="border rounded-2xl bg-white mb-2">
            <button
                onClick={() => setOpen(!open)}
                className="w-full flex justify-between items-center p-3"
            >
                {titulo}
                <span>{open ? "−" : "+"}</span>
            </button>
            {open && <div className="p-3">{children}</div>}
        </div>
    );
};

export default Accordion;