const UserDetails = async ({ params }: { params: Promise<{ id: string }> }) => {
  const param = await params

  console.log("The passed params are: ", param)
  return <div>UserDetails</div>
}

export default UserDetails
