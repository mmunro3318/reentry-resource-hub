export function setManyToMany(db, table, parentCol, childCol, parentId, childIds) {
  const del = db.prepare(`DELETE FROM ${table} WHERE ${parentCol} = ?`);
  const ins = db.prepare(`INSERT INTO ${table} (${parentCol}, ${childCol}) VALUES (?, ?)`);
  const sync = db.transaction((pid, cids) => {
    del.run(pid);
    for (const cid of cids) ins.run(pid, cid);
  });
  sync(parentId, childIds);
}
