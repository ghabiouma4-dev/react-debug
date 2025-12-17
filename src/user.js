function User(props) {
  return (
    <div>
      <h2>الاسم: {props.name}</h2>
      <h3>العمر: {props.age}</h3>
    </div>
  );
}

export default User;
