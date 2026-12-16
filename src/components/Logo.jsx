/** Official mark, drawn on its own 6 x 6 grid from the supplied artwork. */
export const Mark = (props) => (
  <svg viewBox="0 0 6 6" aria-hidden="true" {...props}>
    <path fill="#FF6B00" d="M4 0h2v2L5 3V1H3zM1 1h2v2h2v2L4 6V4H2V2H0z" />
  </svg>
)
export default function Logo() {
  return <span className="lockup"><Mark /><span>Unchained<br />Summit</span></span>
}
