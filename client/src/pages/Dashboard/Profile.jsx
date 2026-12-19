function Profile() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="max-w-4xl mx-auto p-10">

      <div className="bg-white rounded-3xl shadow-xl p-8">

        <h1 className="text-3xl font-bold mb-8">
          My Profile
        </h1>

        <div className="space-y-4">

          <div>
            <strong>Name:</strong> {user?.name}
          </div>

          <div>
            <strong>Email:</strong> {user?.email}
          </div>

        </div>

      </div>

    </div>
  );
}

export default Profile;