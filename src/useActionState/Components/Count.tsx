import { useActionState } from "react"

async function increment (prevState : any, formData: any) {
    console.log(formData.get('name'))
    return prevState + 1;
}

const Count = () => {

    const [state, formAction] = useActionState(increment, 0)


  return (
    <form>
        <h1 className="bg-teal-300 p-2">{state}</h1>
        <button formAction={formAction}>
            Increment
        </button>
        <br />
        <input 
            placeholder="Enter your Name"
            type="text"
            className="border-2"
            name="name"
            />
    </form>
  )
}

export default Count