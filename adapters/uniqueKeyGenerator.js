export default generateUniqueKey = () => {
    const key = crypto.randomUUID();

    return key;
}