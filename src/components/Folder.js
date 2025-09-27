import { useState } from "react";

const Folder = ({ explorer }) => {

    console.log(explorer, "explorerData");
    const [expand, setExpand] = useState(false)

    if (explorer.isFolder) {

        return (
            <div style={{ margin: "1em" }} >
                <div onClick={() => { setExpand(!expand) }}>
                    📁 {explorer.name}
                </div>
                <div style={{ display: expand ? "block" : "none" }}>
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
        return <span>📄{explorer.name}</span>
    }
}

export default Folder