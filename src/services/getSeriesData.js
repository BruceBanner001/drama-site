export async function getSeriesData(url){
    const result = await fetch(url);
    const data = await result.json();
    return data;
}