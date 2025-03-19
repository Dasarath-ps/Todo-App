import React from 'react'
import Sidebar from './Sidebar'
import '../style/todoSection.css'
const Todomain = ({ sidebar }) => {
  return (
    <div>
      <Sidebar sidebar={sidebar} />
      <div className="todo-container">
        <section>
          <div className="to-dos">
            <input placeholder="Enter ToDo" />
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