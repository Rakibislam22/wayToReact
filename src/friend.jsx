import App from "./App"
export default function Friend({ element }) {
    console.log(element)
    return (
        <div className="border">
            <h3>Name: {element.name} </h3>
            <h3>Username: {element.username} </h3>
            <h3>Email: {element.email} </h3>
        </div>
    )
}