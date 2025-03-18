import React, { useState } from 'react'
import Sidebar from './Sidebar';
Sidebar
const Todomain = () => {
  const [sidebar, showSidebar] = useState(false);
  return (
    <div>

      <div className="content">
        <Sidebar show={sidebar} />
        <section>
          <div className="to-dos">
            <input onClick={() => showSidebar(!sidebar)} type="text" placeholder="Enter ToDo" />
          </div>
          <div className="date">
            <input type="date" />
          </div>
          <div className="buttons">
            <button className="btn">Urjent</button>
            <button className="btn">Add</button>
          </div>
        </section>
      </div>

    </div>
  )
}

export default Todomain