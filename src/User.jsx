let User = () =>{
    return(
        <>
        <div className="container">
            <h3 className="m-1 m-lg-4">Users</h3>
           <div>
             <input type="text" placeholder="Search user..." className="form-control w-50 m-1 m-lg-4" />
<table class="user-table m-3">  
  <thead>
    <tr>
      <th>Name</th>
      <th>Company</th>
      <th>Role</th>
      <th>Status</th>
    </tr>
  </thead>

  <tbody>
    <tr>
      <td>Adam Trantow</td>
      <td>Mohr, Langworth and Hills</td>
      <td>UI Designer</td>
      <td><span class="status active">Active</span></td>
    </tr>

    <tr>
      <td>Angel RolfsonKulas</td>
      <td>Koch and Sons</td>
      <td>UI Designer</td>
      <td><span class="status active">Active</span></td>
    </tr>

    <tr>
      <td>Betty Hammer</td>
      <td>Waelchi-VonRueden</td>
      <td>UI Designer</td>
      <td><span class="status active">Active</span></td>
    </tr>

    <tr>
      <td>Billy Braun</td>
      <td>White, Cassin and Goldner</td>
      <td>UI Designer</td>
      <td><span class="status banned">Banned</span></td>
    </tr>

    <tr>
      <td>Billy Stoltenberg</td>
      <td>Medhurst, Moore and Francy</td>
      <td>UI Designer</td>
      <td><span class="status banned">Banned</span></td>
    </tr>
  </tbody>
</table>
           </div>
        </div>  
        </>
    )
}

export default User;

