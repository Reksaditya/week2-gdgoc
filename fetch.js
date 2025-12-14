const getTodo = async (id) => {
  try {
    console.log("Mencoba mengambil data...");
    const res = await fetch(`https://jsonplaceholder.typicode.com/todos/${id}`);

    if (!res.ok) {
      throw new error("Todo Not Found");
    }

    const dataAPI = await res.json();

    const { title } = dataAPI

    return title 
  } catch(err) {
    console.log("Error detected:", err.message);
  } finally {
    setTimeout(() => {
      console.log("--- Proses Selesai ---");
    })
  }
}

const main = async () => {
  const success = await getTodo(1)
  console.log("✅️ Judul TODO:", success)
}

main()