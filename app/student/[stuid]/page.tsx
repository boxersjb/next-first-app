export default async function Page({ params }: { params: { stuid: string } }) {
  const {stuid} = await params;
  return (
    <div>
      <h1>SAU Student</h1>
      <hr />
      Student ID: {stuid}
      <h1>Hi! Hi! Hi!</h1>
    </div>
  );
}
