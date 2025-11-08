
import FormButton from './FormButton'

const myAction = async (formData: any) => {
    await new Promise(resolve => setTimeout(resolve, 2000))

    const newPost = {
        name: formData.get('name'),
        email: formData.get('email')
    }

    console.log(newPost)
}

const Form = () => {
  return (
    <form action={myAction}>
        <div>
            <label htmlFor='name'>Name:</label>
            <input
                className='border-2'
                type='text'
                id='name'
                name='name'
                required
                />
        </div>

        <div>
            <label htmlFor='Email'>Email</label>
            <input 
                className='border-2'
                type='text'
                id='email'
                name='email'
                required
                />
        </div>

        <FormButton />
    </form>
  )
}

export default Form