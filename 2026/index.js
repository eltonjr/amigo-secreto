const people = {"SnVuaW9y":"RHVkYQ==","RWzDs2JpYQ==":"SnVuaW9y","RWx0b24=":"QXJtYW5kaW8=","TWFyaWE=":"SnVjYQ==","SnVjYQ==":"RWx0b24=","QWRyaQ==":"RWzDs2JpYQ==","UGF1bGE=":"TWFyaWE=","RHVkYQ==":"UGF1bGE=","QXJtYW5kaW8=":"QWRyaQ=="};

const base64ToBytes = (base64) => {
	const binString = atob(base64);
	return Uint8Array.from(binString, (m) => m.codePointAt(0));
}

const unmakeHash = (h) => {
	return new TextDecoder().decode(base64ToBytes(h));
}

document.addEventListener("DOMContentLoaded", () => {
	if (window.location.search.indexOf('?id=') < 0) {
		handleError();
		return;
	}

	let id = window.location.search.replace('?id=', '');
	console.log(id);
	const who = unmakeHash(id);

	const c = document.querySelector('#real');
	c.innerHTML = `${who} pegou ${unmakeHash(people[id])}`;
});

const handleError = () => {
	const c = document.querySelector('main');
	c.innerHTML = `URL mal formada`;
}