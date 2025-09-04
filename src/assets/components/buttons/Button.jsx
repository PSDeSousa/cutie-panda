

export default function Button({vPad, hPad, fSize, wth, type = "button", onClick, children}) {
  return (
    <button className="primary-button shadowBorder" type={type}
      onClick={onClick}
      style={{
        paddingTop: vPad,
        paddingRight: hPad,
        paddingBottom: vPad,
        paddingLeft: hPad,
        fontSize: fSize,
        width:wth
        }}>
      {children}
    </button>
  )
}
