import { where } from "sequelize";
import { commentmodel } from "../../DB/models/comment.js"
import { Op } from "sequelize";
export const bulkofComments = async (data) => {
    const commects = await commentmodel.bulkCreate(data)
    return commects;
}

export const updatecomment = async (id, data) => {

    const commects = await commentmodel.findByPk(id);

    if (commects) {



        const user = await commentmodel.update(data, {
            where: {
                id: id,
                userid: data.userid
            },
            validate: false
        });
        return user;

    } else {
        throw new Error("comment not founded");
    }
};

export const findOrCreate = async (data) => {
    const [comment, created] = await commentmodel.findOrCreate({
        where: {
            postid: data.postid,
            userid: data.userid,
            content: data.content

        },
        defaults: data
    })
    return comment;
}

export const searchcomments = async (word) => {
    const result = await commentmodel.findAndCountAll({
        where: {
            content: {
                [Op.like]: `%${word}%`
            }
        }
    })
    return result;
}

export const getnewestcomments = async (postid) => {
    const result = await commentmodel.findAll({
        where: {
            postid: postid
        },
        order: [
            ["createdAt", "DESC"]
        ],
        limit : 3
    }

    )
    return result
}



export const getcommentdetails = async (id) => {

    const result = await commentmodel.findByPk(id, {
        include: [
            {
                model: usermodel
            },
            {
                model: PostModel
            }
        ]
    });

    return result;
};
