import { useState } from "react";
import '../styles.css';

const Folder = ({ explorer }) => {

    console.log(explorer, "explorerData");
    const [expand, setExpand] = useState(false)

    const [showInput, setShowInput] = useState({
        visible: false,
        isFolder: null
    })

    const handleNewFolder = (e, isFolder) => {
        e.stopPropagation()
        setShowInput({
            visible: true,
            isFolder
        })
    }

    if (explorer.isFolder) {
        return (
            <div style={{ margin: "1em" }} >
                <div onClick={() => { setExpand(!expand) }} className="folder">
                    <span>
                        📁 {explorer.name}
                    </span>
                    <div>
                        <button style={{marginRight:"1em"}} onClick={(e) => handleNewFolder(e, true)}>
                            Folder +
                        </button>
                        <button onClick={(e) => handleNewFolder(e, false)}>
                            File +
                        </button>
                    </div>
                </div>
                <div style={{ display: expand ? "block" : "none" }}>
                    {
                        showInput.visible && (
                            <div className="inputContainer">
                                <span>{showInput.isFolder ? "📁" : "📄"}</span>
                                <input type="text" autoFocus onBlur={()=>setShowInput({...showInput, visible: false})} className="inputContainer__input"/>
                            </div>
                        )
                    }
                    {expand && (
                        <div>
                            {(explorer.items ?? []).map((child) => (
                                <Folder key={child.id} explorer={child} />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        )
    } else {
        return <span className="file">📄{explorer.name}</span>
    }
}

export default Folder