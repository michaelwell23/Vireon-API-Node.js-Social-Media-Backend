const { createUserSchema } = require('../schemas/user.schema');
const asyncHandler = require('../../../shared/utils/asyncHandler');

const GetUserService = require('../services/get.user.service');
const ListUsersService = require('../services/list.user.service');
const CreateUserService = require('../services/create.user.service');
const DeleteUserService = require('../services/delete.user.service');
const UpdateUserService = require('../services/update.user.service');

const storageProvider = require('../../../shared/providers/storage.provider');
const AppError = require('../../../shared/errors/AppError');

class UserController {
  list = asyncHandler(async (req, res) => {
    const users = await ListUsersService.execute();
    return res.status(200).json(users);
  });

  get = asyncHandler(async (req, res) => {
    const { id } = req.params;

    const user = await GetUserService.execute(id);

    return res.status(200).json(user);
  });

  create = asyncHandler(async (req, res) => {
    const body = createUserSchema.parse(req.body);

    const file = req.file;

    let filename;

    if (file) {
      filename = await storageProvider.process(file, 'avatars');
    }

    const payload = {
      ...body,
      ...(filename && { avatar: filename }),
    };

    const user = await CreateUserService.execute(payload);

    return res.status(201).json(user);
  });

  update = asyncHandler(async (req, res) => {
    const { id } = req.params;

    const body = createUserSchema.parse(req.body);

    let filename;

    if (req.file) {
      filename = await storageProvider.process(req.file);
    }

    const updatePayload = {
      ...body,
      avatar: filename,
    };

    const updatedUser = await UpdateUserService.execute(id, updatePayload);

    return res.status(200).json(updatedUser);
  });

  delete = asyncHandler(async (req, res) => {
    const { id } = req.params;

    await DeleteUserService.execute(id);

    return res.status(204).send();
  });
}

module.exports = new UserController();
