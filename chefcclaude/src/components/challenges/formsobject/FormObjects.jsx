import './Forms.css'


export const FormObjects = () => {
    const signUp = (formData) => {
        // Object.fromEntries(formData)
        const data = Object.fromEntries(formData)
        // const dietryData = formData.getAll('dietaryRestrictions') 
        // const allData = {
        //     ...data,
        //     dietaryRestrictions: dietryData
        // }

        // with correct variable name
         const dietaryRestrictions = formData.getAll('dietaryRestrictions') 
        const allData = {
            ...data,
            dietaryRestrictions
        }
        console.log(allData);
        
    }

  return (
    <section className='forms'>
        <h1>Signup form </h1>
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
            <label htmlFor="dietaryRestrictions">
                <input type="checkbox" name='dietaryRestrictions' id='check3' value='Vegan'/>
                Vegan
            </label>
            <br />
            <label htmlFor="dietaryRestrictions">
                <input type="checkbox" name='dietaryRestrictions' id='check4' value='Glutenfree'/>
                Glutenfree
            </label>
            <br />
            <label htmlFor="dietaryRestrictions">
                <input type="checkbox" name='dietaryRestrictions' id='check5' value='Kosher' defaultChecked={true}/>
                Kosher
            </label>
            <br />
            </fieldset>

            <label htmlFor="favColor">What is your favorite color?</label>
            <select name="favColor" id="favColor" defaultValue='' required>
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
