import { useState } from "preact/hooks";
import "./app.css";
import tabContent from "./tabContent";

export function App() {
    
  const [activeTab, setActiveTab] = useState(tabContent[0]);

  return (
    <>
    <div className="header bg-amber-300 p-4">
      <h1>My Tabbing System</h1>
    </div>
    <div className="tabs flex space-x-4 mt-4">
      {tabContent.map((tab, index) => (
        <ul key={index}>
          <li>
            <button onClick={() => setActiveTab(tab)} className={`bg-amber-500 text-white px-4 py-2 rounded ${activeTab === tab ? 'activeButton' : ''}`}>{tab.title}</button>
          </li>
        </ul>
      ))}
    </div>
    <div className="content mt-4 p-4 border rounded">
      {activeTab && (
         <p>{activeTab.content}</p>
      )}  
    </div> </>
  );

}