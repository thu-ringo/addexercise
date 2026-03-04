import ToyItem from "./ToyItem";
import "./ToyList.css";
function ToyList({ toys, onAdd }) {
    return (
        <div className="toy-list">
            {toys.map(toy => (
                <ToyItem key={toy.id} toy={toy} onAdd={onAdd} />
            ))}
        </div>
    );
}

export default ToyList;
