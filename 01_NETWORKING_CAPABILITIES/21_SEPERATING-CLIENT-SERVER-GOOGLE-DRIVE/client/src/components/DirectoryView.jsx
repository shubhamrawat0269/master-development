import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

function DirectoryView() {
  const BASE_URL = "http://localhost:4000";
  const [data, setData] = useState([]);
  const [progress, setProgress] = useState(0);
  const [newFileName, setNewFileName] = useState("");
  const [newDirectoryName, setNewDirectoryName] = useState("");
  const { "*": dirPath } = useParams();

  async function getData() {
    const res = await fetch(
      `${BASE_URL}/directory${dirPath ? "/" + dirPath : ""}`,
    );
    const resInJSON = await res.json();
    setData(resInJSON);
  }
  useEffect(() => {
    getData();
  }, [dirPath]);

  async function handleFileChange(e) {
    const fileDetails = e.target.files[0];

    const xhr = new XMLHttpRequest();
    xhr.open("POST", `${BASE_URL}/file/upload/${fileDetails.name}`, true);
    xhr.setRequestHeader("filename", fileDetails.name);

    xhr.onload = function () {
      if (xhr.status >= 200 && xhr.status < 300) {
        setProgress(100);
        getData();
      } else {
        console.error("Upload failed:", xhr.status);
      }
    };

    xhr.upload.onprogress = function (event) {
      if (event.lengthComputable) {
        const progress = Math.round((event.loaded / event.total) * 100);
        // console.log(`Upload Progress: ${progress}%`);
        setProgress(progress);
      }
    };

    xhr.send(fileDetails);
  }

  async function handleDeleteFile(fileId) {
    const response = await fetch(`${BASE_URL}/file/${fileId}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
    });

    const actualData = await response.text();
    getData();
    console.log(actualData);
  }

  async function handleCreateDirectory() {
    try {
      const res = await fetch(
        `${BASE_URL}/directory${dirPath ? "/" + dirPath : ""}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ newDirectoryName }),
        },
      );
      const resInJSON = await res.json();
      setNewDirectoryName("");
      getData();
      console.log(resInJSON);
    } catch (error) {
      console.log(error.message);
    }
  }

  function onRenameFile(oldFileName) {
    setNewFileName(oldFileName);
  }

  async function onSaveFile(fileId) {
    const response = await fetch(`${BASE_URL}/file/edit/${fileId}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ newFileName }),
    });

    const actualData = await response.text();
    getData();
    setNewFileName("");
    console.log(actualData);
  }

  return (
    <div>
      <h1>Mini Drive.</h1>
      <input type="file" onChange={handleFileChange} />
      <input
        type="text"
        value={newFileName}
        onChange={(e) => setNewFileName(e.target.value)}
      />
      <div>{`${progress}%`}</div>
      <div>
        <input
          type="text"
          value={newDirectoryName}
          onChange={(e) => setNewDirectoryName(e.target.value)}
        />
        <button onClick={handleCreateDirectory}>Create Directory</button>
      </div>
      <div>
        {data?.directories?.map(({ id, name }) => {
          return (
            <div key={id} className="container">
              <span>📁</span>
              <p>{name}</p>
              <div className="container">
                <div className="container">
                  <div className="container">
                    <Link to={`./${name}`}>Open</Link>
                  </div>
                </div>
                <button onClick={() => handleDeleteFile(id)}>Delete</button>
                <button onClick={() => onRenameFile(name)}>Rename</button>
                <button onClick={() => onSaveFile(id)}>Save</button>
              </div>
            </div>
          );
        })}
        {data?.files?.map(({ id, name }) => {
          return (
            <div key={id} className="container">
              <span>🗃️</span>
              <p>{name}</p>
              <div className="container">
                <div className="container">
                  <a href={`${BASE_URL}/file/${id}?action=preview`}>Preview</a>
                  <a href={`${BASE_URL}/file/${id}?action=download`}>
                    Download
                  </a>
                </div>
                {/* <div className="container">
                    <Link to={`./${item.name}`}>Open</Link>
                  </div> */}
                <button onClick={() => handleDeleteFile(id)}>Delete</button>
                <button onClick={() => onRenameFile(name)}>Rename</button>
                <button onClick={() => onSaveFile(id)}>Save</button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default DirectoryView;
