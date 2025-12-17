import React from 'react'
function Cursor() {
  return (
    <>
      {/* Cursor */}
      <div
        className="cursor style-one"
        style={{
          transform:
            "translate3d(calc(-50% + 797px), calc(-50% + 286px), 0px)",
        }}
      ></div>

      <div
        className="cursor-inner style-one"
        style={{ left: "797px", top: "286px" }}
      ></div>
    </>
  );
}

export default Cursor;