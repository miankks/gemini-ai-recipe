import './Forms.css'

const Forms = () => {
    // const handleSubmit = (event) => {
    //     event.preventDefault();
    //     const formEl = event.currentTarget
    //     const formData = new FormData(formEl)
    //     const email = formData.get('email')
    //     console.log(email);
    //     formEl.reset();
    // }

    const signUp = (formData) => {
        // const dietryrestrictions = formData.get('dietryrestrictions')
        // const dietryrestrictions = formData.getAll('dietryrestrictions')
        const favColor = formData.get('favColor')
        console.log(favColor);
    }

  return (
    <section className='forms'>
        <h1>Signup form </h1>
        {/* <form method='POST' onSubmit={handleSubmit}> */}
        <form action={signUp}>
            <label htmlFor='email'>Email: </label>
            <input id='email' defaultValue="miankks@gmail.com" type='email' name='email' placeholder='Enter email'/>
            <br />
            <label htmlFor='password'>Password: </label>
            <input id='password' type='password' name='password' placeholder='Enter password' defaultValue='abcdef'/>
            <br />
            <label htmlFor="description">Description: </label>
            <textarea name="description" id="description" defaultValue='This is a description'></textarea>
            <br />
            <fieldset>
                <legend>Employment Status</legend>
            <label htmlFor="employmentStatus">
                <input type="radio" name='employmentStatus' id='check' value='Unemployed'/>
                Unemployed
            </label>
            <br />
            <label htmlFor="employmentStatus">
                <input type="radio" name='employmentStatus' id='check1' value='Part time'/>
                Part time
            </label>
            <br />
            <label htmlFor="employmentStatus">
                <input type="radio" name='employmentStatus' id='check1' value='Full time' defaultChecked={true}/>
                Full time
            </label>
            <br />
            </fieldset>
            <fieldset>
                <legend>Dietry restrictions</legend>
            <label htmlFor="dietryrestrictions">
                <input type="checkbox" name='dietryrestrictions' id='check3' value='Vegan'/>
                Vegan
            </label>
            <br />
            <label htmlFor="dietryrestrictions">
                <input type="checkbox" name='dietryrestrictions' id='check4' value='Glutenfree'/>
                Glutenfree
            </label>
            <br />
            <label htmlFor="dietryrestrictions">
                <input type="checkbox" name='dietryrestrictions' id='check5' value='Kosher' defaultChecked={true}/>
                Kosher
            </label>
            <br />
            </fieldset>

            <label htmlFor="favColor">What is your favorite color?</label>
            <select name="favColor" id="favColor" defaultValue='' required>
            {/* <select name="favColor" id="favColor"> */}
                <option value="" disabled>-- Choose a color --</option>
                <option value="Red">Red</option>
                <option value="Orange">Orange</option>
                <option value="Yellow">Yellow</option>
                <option value="Green">Green</option>
                <option value="Blue">Blue</option>
                <option value="Indigo">Indigo</option>
                <option value="Violet">Violet</option>
            </select>
            <button type='submit'>Submit</button>
        </form>
    </section>
  )
}

export default Forms
{/* <input type="submit" value='Click'/> */}