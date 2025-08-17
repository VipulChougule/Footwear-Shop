import React from 'react'

function Pages() {
  return (
    <div>
      <div class="pagination justify-content-center mt-4">
        <ul class="pagination" >
          <li class="page-item">
            <a href="/men" class="page-link" style={{ borderColor: "transparent", backgroundColor: "white" }}>
              1
            </a>
          </li>
          <li class="page-item">
            <a href="/men2" class="page-link" style={{ borderColor: "transparent", backgroundColor: "white" }}>
              2
            </a>
          </li>
          <li class="page-item">
            <a href="" class="page-link" style={{ borderColor: "transparent", backgroundColor: "white" }}>
              3
            </a>
          </li>
          <li class="page-item">
            <a href="" class="page-link" style={{ borderColor: "transparent", backgroundColor: "white" }}>
              4
            </a>
          </li>
          <li class="page-item active"><a href="" class="page-link">Next</a></li>
        </ul>
      </div>
    </div>
  )
}

export default Pages
