export default function ChristmasTree() {
  return (
    <div className="christmas-tree" aria-label="Cây thông Giáng sinh được trang trí">
      <img src="/images/christmas-tree.svg" alt="" />
      <svg className="tree-light-track" viewBox="0 0 420 520" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <filter id="tree-light-blur" x="-20%" y="-10%" width="140%" height="120%">
            <feGaussianBlur stdDeviation="3" />
          </filter>
        </defs>
        <path
          className="tree-light-path tree-light-glow"
          pathLength="100"
          d="M210 56C193 84 181 103 168 120 180 118 191 115 202 110 177 144 150 177 125 211 142 208 158 203 173 196 136 243 98 288 57 335 87 331 115 324 141 313 106 358 73 402 42 448h336c-31-46-64-90-99-135 26 11 54 18 84 22-41-47-79-92-116-139 15 7 31 12 48 15-25-34-52-67-77-101 11 5 22 8 34 10-13-17-25-36-42-64Z"
        />
        <path
          className="tree-light-path"
          pathLength="100"
          d="M210 56C193 84 181 103 168 120 180 118 191 115 202 110 177 144 150 177 125 211 142 208 158 203 173 196 136 243 98 288 57 335 87 331 115 324 141 313 106 358 73 402 42 448h336c-31-46-64-90-99-135 26 11 54 18 84 22-41-47-79-92-116-139 15 7 31 12 48 15-25-34-52-67-77-101 11 5 22 8 34 10-13-17-25-36-42-64Z"
        />
      </svg>
    </div>
  )
}
